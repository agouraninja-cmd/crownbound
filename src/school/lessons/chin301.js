// CHIN 301 — Reading Real Chinese. Professor Jianhong Shangguan, the Teahouse
// Room in the Moon Gate Pavilion. The first of the two advanced Mandarin
// classes: read without pinyin and without spaces. Lesson 1 attacks a new
// character by its meaning part and sound part (形声字); lesson 2 finds the
// words in a line of characters; lesson 3 reads menus, tickets and signs;
// lesson 4 reads text messages and a short (invented) news story with a
// dictionary. Simplified characters, as used in mainland China. A `say` line
// gives the pinyin after the characters, then a plain-letter respelling.
// Stations: 0 the demonstration table, 1 the teahouse table (Mrs. Qiu), 2 the
// newspaper board (Old Zhang). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin301-1',
    title: 'How to read a character you have never seen',
    minutes: 14,
    goals: [
      'Split a new character into a meaning part and a sound part',
      'Make a good guess at its meaning and its sound',
      'Check the guess in context and then look it up',
    ],
    steps: [
      {
        say: 'Welcome to CHIN 301. Until now your book gave you pinyin. A street sign does not. Today: what to do with a character you have never seen.',
        board: {
          title: 'CHIN 301 · Reading Real Chinese',
          lines: [
            '1  a new character: read its parts',
            '2  words, not characters',
            '3  menus, tickets and signs',
            '4  text messages and the news',
          ],
        },
      },
      { say: 'Good news first. Most characters you will meet are built from two parts. One part hints at the meaning. The other hints at the sound.' },
      {
        say: 'Take 妈, mā, mother. On the left is 女, woman: the meaning part. On the right is 马, mǎ, horse: the sound part. A woman, who sounds like “ma”.',
        board: {
          title: '妈 mā  mother',
          lines: [
            '妈 = 女 + 马',
            '女 nǚ  woman  — the meaning part',
            '马 mǎ  horse  — the sound part',
            'woman + “ma” = mom (the horse has nothing to do with it)',
          ],
        },
      },
      {
        say: 'One sound part gives a whole family. 吗 is the question word: 口, mouth, plus 马. 骂, mà, means to scold: two mouths, shouting, plus 马.',
        board: {
          title: 'The 马 family',
          lines: [
            '妈 mā  = 女 + 马   mother',
            '吗 ma  = 口 + 马   the question word',
            '骂 mà  = 口口 + 马  to scold',
            'Same sound part. The meaning part changes.',
          ],
        },
      },
      {
        say: 'The meaning parts are a small cast. You met 氵 in CHIN 102. Learn these five and you will guess well: water, speech, plants, food, hand.',
        board: {
          title: 'Five meaning parts',
          lines: [
            '氵 water:  河 river · 洗 wash · 清 clear',
            '讠 speech: 说 speak · 请 please · 谢 thank',
            '艹 plants: 茶 tea · 菜 dish · 花 flower',
            '饣 food:   饭 meal · 饱 full · 饿 hungry',
            '扌 hand:   打 hit · 拿 hold · 找 look for',
          ],
        },
      },
      {
        check: {
          ask: 'You see 洗: 氵 on the left, 先 (xiān) on the right. Which guess is best?',
          replies: [
            'Something about fire, sounding like “shuǐ”',
            'Something about water, sounding something like “xiān”',
            'Something about speech, sounding like “yǔ”',
            'Something about plants, sounding like “cài”',
          ],
          right: 1,
          why: '氵 says water, and 先 gives the sound. 洗 is xǐ, to wash: water, and a sound close to xiān.',
        },
      },
      {
        say: 'Now the sound part. Find the part that is a character you know, and say it. 河 is hé, river. The right side is 可, kě. Close, not identical.',
        board: {
          title: 'Sound parts you know',
          lines: [
            '河 hé  river  = 氵 + 可 (kě)',
            '清 qīng clear = 氵 + 青 (qīng)',
            '请 qǐng please = 讠 + 青 (qīng)',
            '情 qíng feeling = 忄(heart) + 青',
            '晴 qíng sunny = 日 (sun) + 青',
          ],
        },
      },
      { say: 'Look at the 青 family. Same sound part, different meaning parts. Water makes clear. Speech makes please. Heart makes feeling. Sun makes sunny.' },
      { say: 'Say the family aloud: qīng, qǐng, qíng, qíng. The sound part holds them together. That is why one known character unlocks several new ones.' },
      { phrase: { text: '河水很清。', say: 'Héshuǐ hěn qīng. · huh-shway hun ching', means: 'The river water is clear.' } },
      { phrase: { text: '今天是晴天。', say: 'Jīntiān shì qíngtiān. · jin-tyen shrr ching-tyen', means: 'Today is a sunny day.' } },
      {
        check: {
          ask: 'A sign says 晴天. You know 日 (sun, day) and 青 (qīng). What is the best guess?',
          replies: [
            'A sunny day, sounding like “qíng”',
            'A night of rain, sounding like “yǔ”',
            'A cold day, sounding like “lěng”',
            'A day of speech, sounding like “shuō”',
          ],
          right: 0,
          why: '日 hints at sun or day, and 青 gives the sound. 晴天, qíngtiān, is a sunny day.',
        },
      },
      { say: 'Be honest about the limits. Sounds have drifted over two thousand years. 猜, cāi, to guess, holds 青 too, but sounds far from qīng. A rough guide only.' },
      { say: 'Sometimes the sound part sits on the left: 期, qī, is 其, qí, plus 月. And some characters are only pictures, with no parts to read: 山, 日, 月, 人.' },
      {
        say: 'So the method has five steps. Meaning part. Sound part. A guess. A check in the sentence. Then the dictionary, to be sure.',
        board: {
          title: 'The five steps',
          lines: [
            '1  find the meaning part',
            '2  find the sound part',
            '3  guess: a thing in that field, near that sound',
            '4  check it against the sentence',
            '5  look it up, and keep it',
          ],
        },
      },
      { say: 'The professor has set out three cards at the demonstration table. No pinyin on any of them. Go and read them like a native would: by parts.' },
      {
        lab: {
          title: 'Three cards, no pinyin',
          at: 0,
          intro: 'Come to the demonstration table. Three cards lie face up. Each has one character and nothing else. Guess them by their parts.',
          steps: [
            { do: 'Look at the first card', see: 'It shows 饭. On the left is 饣, a food part. On the right is 反, fǎn, a word you know: “opposite”. Professor Shangguan says: “It is on a restaurant menu.”' },
            {
              do: 'Guess the first card',
              ask: 'What is 饭 most likely to be?',
              replies: ['A food word, sounding like “fan”', 'A river, sounding like “hé”', 'A word for speech, sounding like “fǎn”'],
              right: 0,
              why: '饣 is the food part and 反 gives the sound. 饭, fàn, is cooked rice, and by extension a meal.',
            },
            { do: 'Turn to the second card', see: 'It shows 钟. On the left is 钅, a metal part. On the right is 中, zhōng, “middle”. The professor lifts a small brass thing from the table: it rings when he flicks it.' },
            {
              do: 'Guess the second card',
              ask: 'What is a metal thing that sounds like “zhōng”?',
              replies: ['A bell or clock', 'A coin purse', 'A spade'],
              right: 0,
              why: '钟, zhōng, is a bell, and the word for a clock. The sound part gave the pronunciation exactly.',
            },
            { do: 'Read the third card', see: 'It shows 猫. On the left is 犭, an animal part. On the right is 苗, miáo, “seedling”. From the cardboard comes a small “meow”.' },
            {
              do: 'Guess the third card',
              ask: 'An animal, sounding something like “miáo”. Which fits?',
              replies: ['A cat, māo', 'A horse, mǎ', 'A fish, yú'],
              right: 0,
              why: '猫, māo, is a cat. 犭 says animal, and 苗 is close in sound. Notice the sound is near: the m is the same, but the ending and the tone moved.',
            },
          ],
          record: 'Pick one character from this lesson and write its meaning part, its sound part and your guess.',
          after: 'Three cards, three good guesses. Real readers do this all day long, then check a dictionary.',
        },
      },
      { speak: { text: '河水很清。', say: 'Héshuǐ hěn qīng. · huh-shway hun ching', means: 'The river water is clear.' } },
      { phrase: { text: '我很忙。', say: 'Wǒ hěn máng. · woh hun mahng', means: 'I am very busy.' } },
      { phrase: { text: '你吃饭了吗？', say: 'Nǐ chī fàn le ma? · nee chrr fahn luh mah', means: 'Have you eaten?' } },
      { speak: { text: '今天是晴天。', say: 'Jīntiān shì qíngtiān. · jin-tyen shrr ching-tyen', means: 'Today is a sunny day.' } },
      { speak: { text: '你吃饭了吗？', say: 'Nǐ chī fàn le ma? · nee chrr fahn luh mah', means: 'Have you eaten?' } },
      { phrase: { text: '请洗手。', say: 'Qǐng xǐ shǒu. · ching shee show', means: 'Please wash your hands.' } },
      { translate: { ask: 'Type in pinyin: Please wash your hands.', accept: ['Qǐng xǐ shǒu.', 'qǐng xǐshǒu', '请洗手'], hint: 'qǐng + xǐ (wash) + shǒu (hand)' } },
      { translate: { ask: 'Type in pinyin: Today is a sunny day.', accept: ['Jīntiān shì qíngtiān.', 'jīntiān shì qíng tiān', 'jīntiān qíngtiān', '今天是晴天', '今天晴天', 'jīntiān shì ge qíngtiān', '今天是个晴天'], hint: 'today + is + a sunny day' } },
      { listen: { text: '我很忙，没有时间。', ask: 'What did the speaker say?', replies: ['I am busy and have no time.', 'I am hungry and want to eat.', 'The river is clear.'], right: 0, why: 'Wǒ hěn máng, méiyǒu shíjiān. 忙 (忄 heart + 亡 wáng) means busy.' } },
      { listen: { text: '河水很清。', ask: 'What did she say about the water?', replies: ['It is cold.', 'It is clear.', 'It is deep.'], right: 1, why: 'Héshuǐ hěn qīng. 清 qīng is clear, the same sound part as 请.' } },
      { explain: { ask: 'A new character appears on a sign. Explain how you would try to read it.', look: ['meaning', 'sound', 'guess', 'context', 'dictionary'], model: 'Find the meaning part and the sound part. Make a guess about the field and the rough sound, check it in the sentence, then look it up in a dictionary.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Most characters have a meaning part (妈: 女) and a sound part (妈: 马). Real words, 妈 mā, 吗 ma and 骂 mà, share 马.',
      'Learn the common meaning parts: 氵 water, 讠 speech, 艹 plants, 饣 food, 扌 hand, 忄 heart.',
      'The sound part is a rough guide, often the vowel. Tone and first letter may differ, and the sound part may sit on the left.',
      'Five steps: meaning part, sound part, guess, check in context, look it up.',
    ],
    words: [
      { term: '部首 (bùshǒu)', means: 'radical, a character’s section-heading part', say: 'boo-show' },
      { term: '形旁 (xíngpáng)', means: 'the meaning part of a character', say: 'shing-pahng' },
      { term: '声旁 (shēngpáng)', means: 'the sound part of a character', say: 'shung-pahng' },
      { term: '河 (hé)', means: 'river', say: 'huh' },
      { term: '清 (qīng)', means: 'clear', say: 'ching' },
      { term: '晴 (qíng)', means: 'sunny (clear sky)', say: 'ching' },
      { term: '洗 (xǐ)', means: 'to wash', say: 'shee' },
      { term: '忙 (máng)', means: 'busy', say: 'mahng' },
      { term: '饭 (fàn)', means: 'cooked rice, a meal', say: 'fahn' },
      { term: '钟 (zhōng)', means: 'bell, clock', say: 'johng' },
      { term: '猫 (māo)', means: 'cat', say: 'mow' },
      { term: '猜 (cāi)', means: 'to guess', say: 'tsigh' },
    ],
    homework: {
      deed: 'Guess ten unknown characters by their parts',
      how: 'Open any Chinese page (a menu, the Chinese Wikipedia, a news site). Pick ten characters you do not know. For each, write its meaning part, its sound part and your guess at the meaning and the sound. Then look each up and mark whether you were right.',
      link: 'https://www.mdbg.net/chinese/dictionary',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin301-2',
    title: 'Words, not characters: finding where each word ends',
    minutes: 14,
    goals: [
      'Use anchor words, measure words and punctuation to cut a line',
      'Group the leftover characters into the longest words you know',
      'Notice when a line can be split two ways and let context decide',
    ],
    steps: [
      {
        say: 'Look at this line: 我喜欢北京烤鸭。 No spaces at all. Where does each word end? That is today’s problem.',
        board: {
          title: 'No spaces',
          lines: [
            '我喜欢北京烤鸭。',
            '我 / 喜欢 / 北京 / 烤鸭。',
            'I / like / Beijing / roast duck.',
          ],
        },
      },
      { say: 'English puts a space between words. Chinese does not. The character is the unit of writing, but the word is the unit of meaning.' },
      { say: 'Words come in different lengths. Two characters is the most common length in modern Chinese. One character stands alone often too: 我, 好, 吃.' },
      {
        say: 'Characters build words, and you can often guess a new one. 电 is electric, 话 is speech: 电话, telephone. 电脑 is “electric brain”: computer.',
        board: {
          title: 'Characters build words',
          lines: [
            '电 + 话 = 电话  telephone',
            '电 + 脑 = 电脑  computer',
            '火 + 车 = 火车  train',
            '手 + 机 = 手机  cell phone',
          ],
        },
      },
      {
        check: {
          ask: 'You know 电 (electric) and 影 (a shadow, a picture). Which is the best guess for 电影?',
          replies: ['A power plant', 'A movie', 'A shadow puppet'],
          right: 1,
          why: 'Electric pictures: a movie. Guessing from the parts works often, but check the dictionary.',
        },
      },
      { say: 'But the sum is not always the meaning. 东西, east-west, means “thing”. 马上, on a horse, means “right away”. Treat words as words.' },
      {
        say: 'The first tool is anchors: small words that usually stand alone. They are the best places to cut the line. Check the result.',
        board: {
          title: 'Anchors',
          lines: [
            '的 了 在 是 不 很 吗 呢 也 都',
            'number + measure word: 一杯  两个  三本',
            'punctuation: 。 ， ？ ！',
            'Cut the line at an anchor first.',
          ],
        },
      },
      {
        say: 'Try 他不是我的老师。 The anchors 不, 是 and 的 cut it. What is left: 他, 我 and 老师. Three words and three anchors.',
        board: {
          title: 'Cut at the anchors',
          lines: [
            '他不是我的老师。',
            '他 / 不 / 是 / 我 / 的 / 老师。',
            'He is not my teacher.',
          ],
        },
      },
      { phrase: { text: '他不是我的老师。', say: 'Tā bú shì wǒ de lǎoshī. · tah boo shrr woh duh low-shrr', means: 'He is not my teacher.' } },
      {
        say: 'The second tool: group what is left into the longest word you know. 请问地铁站在哪儿？ The anchor 在 splits it. 请问地铁站 then splits into 请问 and 地铁站.',
        board: {
          title: 'Longest known word first',
          lines: [
            '请问地铁站在哪儿？',
            '请问 / 地铁站 / 在 / 哪儿 ？',
            'May I ask: where is the subway station?',
            '(地铁站 is 地铁 + 站: subway + station)',
          ],
        },
      },
      {
        check: {
          ask: 'Cut 我们明天坐火车去北京。 into words. Which is right?',
          replies: [
            '我们明 / 天坐 / 火车去 / 北京',
            '我 / 们明 / 天坐火 / 车去北京',
            '我们 / 明天 / 坐 / 火车 / 去 / 北京',
            '我们明天 / 坐火 / 车去 / 北 / 京',
          ],
          right: 2,
          why: '我们, 明天, 火车 and 北京 are words you know, and 坐 and 去 are verbs. A good cut leaves no stray character.',
        },
      },
      {
        say: 'Sometimes a line splits two ways. 乒乓球拍卖完了 is famous. It can be an auction of table-tennis balls that is over, or paddles that have sold out.',
        board: {
          title: 'Two ways to cut',
          lines: [
            '乒乓球拍卖完了',
            '乒乓球 / 拍卖 / 完了  the auction of balls is over',
            '乒乓球拍 / 卖完了  the paddles are sold out',
            'Real life: the situation decides.',
          ],
        },
      },
      { say: 'Punctuation helps too. 、is a list comma: 苹果、香蕉、橘子. Titles of books and films sit inside 《 》. Quotations use “ ”.' },
      { say: 'One more tip. When you look something up, look up the word, not the characters. 东西 is not “east” and “west”. Search for the whole word.' },
      { say: 'Old Zhang at the newspaper board has pinned three lines for you to cut. He reads three papers before breakfast. He will tell you if you are wrong.' },
      {
        lab: {
          title: 'Cutting headlines',
          at: 2,
          intro: 'Come to the newspaper board. Old Zhang has pinned three strips of paper. Cut each into words, one at a time.',
          steps: [
            { do: 'Read the first strip', see: 'It says 请问地铁站在哪儿？ Old Zhang: “这个问题，你一定能看懂。” You can surely read this question.' },
            {
              do: 'Find the anchor',
              ask: 'Which character is the best anchor for cutting 请问地铁站在哪儿？',
              replies: ['请', '在', '站'],
              right: 1,
              why: '在 (be at) is a small word that splits subject from place. Cut there: 请问地铁站 / 在 / 哪儿.',
            },
            { do: 'Read the second strip', see: 'It says 我喜欢北京烤鸭。 Old Zhang taps 烤鸭 and says: “北京烤鸭 is a famous dish, but dictionaries list 烤鸭 on its own. It means roast duck.”' },
            {
              do: 'Choose the cut',
              ask: 'Which cut is best for 我喜欢北京烤鸭。',
              replies: ['我 / 喜 / 欢北 / 京烤 / 鸭', '我 / 喜欢 / 北京 / 烤鸭', '我喜 / 欢北京 / 烤鸭'],
              right: 1,
              why: '我 is a pronoun, 喜欢 a verb, 北京 a city and 烤鸭 a dish. Each group is a word, and none is left over.',
            },
            { do: 'Read the joke strip', see: 'The third strip says 乒乓球拍卖完了. Old Zhang chuckles: “这个，可以有两种看法。” This one can be read in two ways.' },
            {
              do: 'Say what it means',
              ask: 'How many readings does 乒乓球拍卖完了 have?',
              replies: ['One: the auction is over', 'Two: the auction is over, or the paddles are sold out', 'Two: the balls and the paddles are lost'],
              right: 1,
              why: '乒乓球 / 拍卖 / 完了 means the auction is over. 乒乓球拍 / 卖完了 means the paddles are sold out. Context decides.',
            },
          ],
          record: 'Write a short Chinese line you know, remove the spaces and cut it into words again.',
          after: 'Anchors first, the longest known words next, and a check at the end. That is word-reading.',
        },
      },
      { speak: { text: '我喜欢北京烤鸭。', say: 'Wǒ xǐhuan Běijīng kǎoyā. · woh shee-hwahn bay-jing kow-yah', means: 'I like Beijing roast duck.' } },
      { speak: { text: '他不是我的老师。', say: 'Tā bú shì wǒ de lǎoshī. · tah boo shrr woh duh low-shrr', means: 'He is not my teacher.' } },
      { phrase: { text: '我喜欢北京烤鸭。', say: 'Wǒ xǐhuan Běijīng kǎoyā. · woh shee-hwahn bay-jing kow-yah', means: 'I like Beijing roast duck.' } },
      { phrase: { text: '我们明天坐火车去北京。', say: 'Wǒmen míngtiān zuò huǒchē qù Běijīng. · woh-men ming-tyen dzwoh hwoh-chuh chyew bay-jing', means: 'Tomorrow we are taking the train to Beijing.' } },
      { phrase: { text: '他在看电视。', say: 'Tā zài kàn diànshì. · tah dzigh kahn dyen-shrr', means: 'He is watching TV.' } },
      { speak: { text: '我们明天坐火车去北京。', say: 'Wǒmen míngtiān zuò huǒchē qù Běijīng. · woh-men ming-tyen dzwoh hwoh-chuh chyew bay-jing', means: 'Tomorrow we are taking the train to Beijing.' } },
      { translate: { ask: 'Type in pinyin: I like Beijing roast duck.', accept: ['Wǒ xǐhuan Běijīng kǎoyā.', 'Wǒ xǐhuān Běijīng kǎoyā.', '我喜欢北京烤鸭'], hint: 'I + like + Beijing + roast duck' } },
      { translate: { ask: 'Type in pinyin: He is not my teacher.', accept: ['Tā bú shì wǒ de lǎoshī.', 'tā bù shì wǒ de lǎoshī', 'tā búshì wǒ de lǎoshī', '他不是我的老师', '她不是我的老师'], hint: 'he + not + is + my + teacher' } },
      { listen: { text: '他在看电视。', ask: 'What is he doing?', replies: ['Watching TV', 'Taking the subway', 'Eating roast duck'], right: 0, why: 'Tā zài kàn diànshì. 在 before a verb means he is doing it now; 电视 is television.' } },
      { note: { prompt: 'Write one line of Chinese you know with no spaces, then mark the words with slashes.', example: '我们明天去北京 → 我们 / 明天 / 去 / 北京' } },
      { pause: PAUSE },
    ],
    recap: [
      'Chinese has no spaces. Characters are units of writing, words are units of meaning: 喜欢, 老师, 地铁站.',
      'Cut first at anchors: 的 了 在 是 不 很 吗 呢, number + measure word, and punctuation (。，、？！《》).',
      'Group what is left into the longest word you know, and keep no stray characters. 东西 and 马上 are words, not sums.',
      'Some lines split two ways, such as 乒乓球拍卖完了. Context decides, and you look up words, not single characters.',
    ],
    words: [
      { term: '词 (cí)', means: 'word', say: 'tsuh' },
      { term: '字 (zì)', means: 'character', say: 'dzuh' },
      { term: '标点 (biāodiǎn)', means: 'punctuation', say: 'byow-dyen' },
      { term: '北京 (Běijīng)', means: 'Beijing', say: 'bay-jing' },
      { term: '烤鸭 (kǎoyā)', means: 'roast duck', say: 'kow-yah' },
      { term: '电话 (diànhuà)', means: 'telephone', say: 'dyen-hwah' },
      { term: '电脑 (diànnǎo)', means: 'computer', say: 'dyen-now' },
      { term: '火车 (huǒchē)', means: 'train', say: 'hwoh-chuh' },
      { term: '电视 (diànshì)', means: 'television', say: 'dyen-shrr' },
      { term: '东西 (dōngxi)', means: 'thing, stuff', say: 'dohng-shee' },
      { term: '马上 (mǎshàng)', means: 'right away', say: 'mah-shahng' },
      { term: '地铁站 (dìtiězhàn)', means: 'subway station', say: 'dee-tyeh-jahn' },
    ],
    homework: {
      deed: 'Cut five real Chinese sentences into words',
      how: 'Open a Chinese news page or the Chinese Wikipedia. Copy five short sentences onto paper. Draw a slash between words, anchors first. Look up any two-character word you are not sure of, as a word, and write down five new words with meanings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin301-3',
    title: 'Menus, tickets and signs as they are really printed',
    minutes: 14,
    goals: [
      'Read a menu’s headings, cooking methods and spice levels',
      'Pick out the train, time and seat on a ticket',
      'Understand the common warnings and notices on signs',
    ],
    steps: [
      {
        say: 'Menus, tickets and signs look hard. But they use a small stock of words, over and over. Learn the stock and you read hundreds of lines.',
        board: {
          title: 'The stock of everyday print',
          lines: [
            'Menus: headings, how it is cooked, spice',
            'Tickets: from, to, when, which seat',
            'Signs: forbidden, careful, open, closed',
          ],
        },
      },
      {
        say: 'A menu is grouped under headings. Cold dishes. Hot dishes. Soups. Staples, such as rice and noodles. Drinks. Find the heading first.',
        board: {
          title: 'Menu headings',
          lines: [
            '凉菜 liángcài — cold dishes',
            '热菜 rècài — hot dishes',
            '汤 tāng — soup',
            '主食 zhǔshí — staples: rice, noodles, buns',
            '饮料 yǐnliào — drinks',
          ],
        },
      },
      {
        say: 'A dish name often says how it is cooked, then what it is made of. Learn the cooking words and half the menu opens.',
        board: {
          title: 'Cooking words',
          lines: [
            '炒 chǎo — stir-fry:  炒饭 fried rice',
            '蒸 zhēng — steam',
            '烤 kǎo — roast or bake:  烤鸭',
            '炸 zhá — deep-fry',
            '红烧 hóngshāo — braise in soy sauce',
          ],
        },
      },
      { say: 'Decode a name. 西红柿炒鸡蛋: tomato, stir-fry, egg. A famous, simple dish. 糖醋排骨: sweet-and-sour ribs. 红烧肉: red-braised pork.' },
      { say: 'Notice how short everything is. A sign has two to four characters. A dish has three to five. Short, patterned lines can be learned whole.' },
      { say: 'Some names tell stories, not recipes. 鱼香肉丝 has no fish in it. 鱼香 is a sauce style. 麻婆豆腐, Mapo tofu, is a spicy tofu dish. Ask, or point.' },
      {
        say: 'Spice and portion marks matter. 辣, là, is spicy. Many places offer levels. 素菜 is a vegetarian dish. 份, fèn, is a portion.',
        board: {
          title: 'Spice, size and price',
          lines: [
            '辣 là — spicy · 微辣 mild · 中辣 medium · 特辣 extra',
            '素菜 sùcài — vegetarian dish',
            '大份 large · 小份 small',
            '38元/份 — 38 yuan a portion',
          ],
        },
      },
      {
        check: {
          ask: 'Which dish has meat? (西兰花 broccoli, 排骨 ribs, 黄瓜 cucumber, 青菜 greens)',
          replies: ['清炒西兰花', '凉拌黄瓜', '红烧排骨', '蒜蓉青菜'],
          right: 2,
          why: '排骨 is ribs. The other dishes are named for a vegetable, and the cooking word says stir-fried or cold-tossed.',
        },
      },
      { say: 'Mrs. Qiu will hand you a paper menu in a moment. Try it: find the heading first, then the cooking word, then the ingredient.' },
      {
        lab: {
          title: 'The paper menu',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu will hand you a menu. Find your way around it.',
          steps: [
            { do: 'Take the menu', see: 'Mrs. Qiu hands it over. Headings run down it in neat columns. She asks: “您想吃点儿什么？” Nín xiǎng chī diǎnr shénme? What would you like to eat?' },
            {
              do: 'Find the cold dishes',
              ask: 'Which heading means cold dishes?',
              replies: ['热菜', '凉菜', '主食'],
              right: 1,
              why: '凉 is cool or cold, so 凉菜 is cold dishes. 热 is hot and 主食 are staples.',
            },
            {
              do: 'Choose a dish with no meat',
              ask: 'You want no meat. Which fits? (鸡蛋 egg, 肉 meat)',
              replies: ['红烧肉', '糖醋排骨', '西红柿炒鸡蛋'],
              right: 2,
              why: '西红柿炒鸡蛋 is tomato and egg. 红烧肉 has 肉 (meat) and 糖醋排骨 has ribs.',
            },
            {
              do: 'Ask if there is meat in it',
              ask: 'Which asks: “Is there meat in this one?”',
              replies: ['这个有肉吗？', '有这个肉吗？', '这个肉有吗？'],
              right: 0,
              why: '这个有肉吗？ is “this one, has meat, ma?” The other two ask for a different thing or are not natural.',
            },
          ],
          record: 'Write a menu line in Chinese from a restaurant you know and say what is in it.',
          after: 'Headings, then the cooking word, then the ingredient. A menu is a puzzle with only a few pieces.',
        },
      },
      {
        say: 'Now tickets. On a train ticket you see two stations with an arrow, the date, a time, a train number, and a seat. Here are the words.',
        board: {
          title: 'On a train ticket',
          lines: [
            '车次 chēcì — train number',
            '座位 zuòwèi — seat · 二等座 second class · 一等座 first',
            '开 kāi — departs: 08:30开',
            '检票口 jiǎnpiàokǒu — ticket gate · 站台 platform',
            '2026年5月1日 — May 1, 2026 (年 year, 月 month, 日 day)',
          ],
        },
      },
      { say: 'The letter in front of a train number tells you the kind. G is high-speed. D is a fast bullet train. K is a conventional, slower train.' },
      {
        check: {
          ask: 'A ticket says G123 and 二等座, with 08:30开. What can you tell?',
          replies: [
            'A bus, first class, arriving at 8:30',
            'A slow train, standing only, closing at 8:30',
            'A high-speed train, second-class seat, leaving at 8:30',
            'A plane, business class, boarding at 8:30',
          ],
          right: 2,
          why: 'G is high-speed, 二等座 is a second-class seat, and 开 after a time means departs.',
        },
      },
      {
        say: 'Finally signs. Two command words matter. 禁止, jìnzhǐ, means forbidden, and 请勿, qǐngwù, means please do not. What follows is the forbidden thing.',
        board: {
          title: 'Signs',
          lines: [
            '禁止吸烟 no smoking · 请勿拍照 no photos, please',
            '小心地滑 careful: slippery floor',
            '推 push · 拉 pull · 出口 exit · 免费 free',
            '营业中 open · 休息中 closed',
          ],
        },
      },
      { say: 'One last detail. Modern signs run left to right. On old plaques and calligraphy, a short line may run right to left. Look at the setting.' },
      {
        check: {
          ask: 'Which sign tells you NOT to do something?',
          replies: ['免费WiFi', '营业中', '出口', '请勿吸烟'],
          right: 3,
          why: '请勿 means please do not. 请勿吸烟 is “please do not smoke”. 免费 is free, 营业中 is open and 出口 is an exit.',
        },
      },
      {
        lab: {
          title: 'The ticket and the signs',
          at: 2,
          intro: 'Come to the newspaper board. Old Zhang has pinned a ticket and a few notices there. Read them.',
          steps: [
            { do: 'Read the ticket', see: 'It says 北京南站 → 上海虹桥站, 2026年5月1日, 08:30开, G123, 二等座. Old Zhang: “这张票，你看得懂吗？” Can you read this ticket?' },
            {
              do: 'Find the departure time',
              ask: 'Which part tells you when the train leaves?',
              replies: ['G123', '08:30开', '二等座'],
              right: 1,
              why: '开 after a time means the train leaves at that time. G123 is the train and 二等座 is the seat.',
            },
            { do: 'Read the notice on the floor', see: 'Old Zhang taps a yellow sign standing by the board. It says 小心地滑. He steps carefully around it.' },
            {
              do: 'Decide what to do',
              ask: 'What does 小心地滑 tell you?',
              replies: ['Walk carefully: the floor is slippery', 'Take off your shoes', 'Pay at the desk'],
              right: 0,
              why: '小心 is be careful, 地 is the ground or floor and 滑 means slippery.',
            },
            { do: 'Read the museum case', see: 'A small case holds a painted fan. The label says 禁止拍照. Old Zhang puts his phone away at once.' },
            {
              do: 'Say what it means',
              ask: 'What does 禁止拍照 mean?',
              replies: ['Photos are for sale', 'No photos', 'Please queue'],
              right: 1,
              why: '禁止 means forbidden and 拍照 means to take a photo.',
            },
          ],
          record: 'Look at one real sign or ticket near you, in any language, and say what four things it tells you.',
          after: 'Ticket, notice and sign: all short, all patterned. You will see them again on every trip.',
        },
      },
      { phrase: { text: '我要一个西红柿炒鸡蛋。', say: 'Wǒ yào yí ge xīhóngshì chǎo jīdàn. · woh yow ee guh shee-hohng-shrr chow jee-dahn', means: 'I would like a tomato and egg stir-fry.' } },
      { phrase: { text: '这个有肉吗？', say: 'Zhège yǒu ròu ma? · juh-guh yoh roh mah', means: 'Is there meat in this one?' } },
      { phrase: { text: '一张二等座。', say: 'Yì zhāng èr děng zuò. · ee jahng ar dung dzwoh', means: 'One second-class seat, please.' } },
      { phrase: { text: '小心地滑。', say: 'Xiǎoxīn dìhuá. · shyow-sheen dee-hwah', means: 'Careful: slippery floor.' } },
      { speak: { text: '我要一个西红柿炒鸡蛋。', say: 'Wǒ yào yí ge xīhóngshì chǎo jīdàn. · woh yow ee guh shee-hohng-shrr chow jee-dahn', means: 'I would like a tomato and egg stir-fry.' } },
      { speak: { text: '这个有肉吗？', say: 'Zhège yǒu ròu ma? · juh-guh yoh roh mah', means: 'Is there meat in this one?' } },
      { speak: { text: '一张二等座。', say: 'Yì zhāng èr děng zuò. · ee jahng ar dung dzwoh', means: 'One second-class seat, please.' } },
      { translate: { ask: 'Type in pinyin: Is there meat in this one?', accept: ['Zhège yǒu ròu ma?', 'zhè ge yǒu ròu ma', 'zhèi ge yǒu ròu ma', 'zhège yǒu méiyǒu ròu', '这个有肉吗', '这个有没有肉'], hint: 'this one + has + meat + ma' } },
      { translate: { ask: 'Type in pinyin: One second-class seat.', accept: ['Yì zhāng èr děng zuò.', 'yī zhāng èr děng zuò', 'yì zhāng èrděngzuò', '一张二等座'], hint: 'one (zhāng) + second class + seat' } },
      { translate: { ask: 'Type in pinyin: No smoking.', accept: ['jìnzhǐ xīyān', 'jìn zhǐ xī yān', 'qǐngwù xīyān', '禁止吸烟', '请勿吸烟'], hint: 'forbidden + smoke' } },
      { listen: { text: '我要一份红烧肉。', ask: 'What does she order?', replies: ['Red-braised pork', 'Fried rice', 'Tomato and egg'], right: 0, why: 'Wǒ yào yí fèn hóngshāo ròu. 红烧肉 is red-braised pork, and 份 is a portion.' } },
      { listen: { text: '这趟车八点半开。', ask: 'When does the train leave?', replies: ['At 8:00', 'At 8:30', 'At 9:30'], right: 1, why: 'Zhè tàng chē bā diǎn bàn kāi. 八点半 is half past eight, and 开 means departs.' } },
      { explain: { ask: 'Explain how to read an unfamiliar dish name on a menu.', look: ['heading', 'cooking', 'ingredient', 'ask'], model: 'Find the heading, then the cooking word such as 炒 or 烤, then the main ingredient. If the name tells a story, ask or point.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Menus have headings (凉菜 热菜 汤 主食 饮料). Dish names give the cooking word and the ingredient: 炒 烤 蒸 炸 红烧.',
      '辣 is spicy (微辣 mild, 中辣 medium, 特辣 extra), 素菜 is a vegetarian dish, 份 is a portion and 38元 a price.',
      'A ticket shows two stations, the date, the time (08:30开), the train (G, D, K) and the seat (二等座).',
      '禁止 and 请勿 mean forbidden and please do not. 小心 means careful, 营业中 open and 休息中 closed.',
    ],
    words: [
      { term: '菜单 (càidān)', means: 'menu', say: 'tsigh-dahn' },
      { term: '凉菜 (liángcài)', means: 'cold dishes', say: 'lyahng-tsigh' },
      { term: '热菜 (rècài)', means: 'hot dishes', say: 'ruh-tsigh' },
      { term: '主食 (zhǔshí)', means: 'staple food', say: 'joo-shrr' },
      { term: '炒 (chǎo)', means: 'to stir-fry', say: 'chow' },
      { term: '辣 (là)', means: 'spicy', say: 'lah' },
      { term: '素菜 (sùcài)', means: 'vegetarian dish', say: 'soo-tsigh' },
      { term: '车次 (chēcì)', means: 'train number', say: 'chuh-tsuh' },
      { term: '二等座 (èrděngzuò)', means: 'second-class seat', say: 'ar-dung-dzwoh' },
      { term: '禁止 (jìnzhǐ)', means: 'forbidden', say: 'jin-jrr' },
      { term: '小心 (xiǎoxīn)', means: 'careful', say: 'shyow-sheen' },
      { term: '营业中 (yíngyèzhōng)', means: 'open for business', say: 'ying-yeh-johng' },
    ],
    homework: {
      deed: 'Decode eight dishes on a real Chinese menu',
      how: 'Find a Chinese menu: a restaurant near you or one online. Pick eight dishes written in characters. For each, write the cooking word, the main ingredient and the spice level. Then check at least three with a dictionary or by asking the staff.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin301-4',
    title: 'Text messages and a short news story, with a dictionary',
    minutes: 14,
    goals: [
      'Read short everyday messages and the habits behind them',
      'Read a short news story by its pattern, numbers and quotes',
      'Use a dictionary to look up words, not just characters',
    ],
    steps: [
      {
        say: 'Last lesson of the unit. Real people texting, and a real news story. Different speeds, same method: parts, words, and a dictionary.',
        board: {
          title: 'Messages and news',
          lines: [
            'Texts: short, casual, full of habits',
            'News: formal, with a pattern',
            'Both: read words, look words up',
          ],
        },
      },
      { say: 'People type Chinese in pinyin and pick the character. So typos are homophones. 在 and 再 are both zài. If a character looks wrong, say it aloud.' },
      { say: 'Short replies are everywhere. 嗯, mm-hm. 哦, oh, I see. 好的, OK. 收到, got it. 哈哈 is laughter. 呵呵 can sound cold or sarcastic, so be careful.' },
      { say: 'Lines you will see all the time. 在吗？ Are you there? People often wait for an answer before they say the real thing. 到了, I have arrived.' },
      { say: 'Numbers act as code. 88 sounds like “bye-bye”. 666, liù liù liù, means great. 520, wǔ èr líng, sounds like 我爱你, wǒ ài nǐ: I love you.' },
      {
        check: {
          ask: 'A friend texts: 我到了，你在哪儿？ What does she want to know?',
          replies: ['What time it is', 'What you ate', 'Where you are, because she has arrived', 'When you are leaving'],
          right: 2,
          why: '到了 means arrived and 你在哪儿 means where are you. She is waiting for you.',
        },
      },
      {
        say: 'Here is a real-sounding exchange. Read it as words, not as characters. Anchors, then the longest words.',
        board: {
          title: 'A small conversation',
          lines: [
            'A: 你在哪儿？我到了。',
            'B: 马上到，等我五分钟。',
            'A: 好的，我在门口。',
            'B: 收到！',
          ],
        },
      },
      {
        lab: {
          title: 'Mrs. Qiu’s phone',
          at: 1,
          intro: 'Come to the teahouse table. Mrs. Qiu’s nephew has sent her some messages. She would like a reader. That is you.',
          steps: [
            { do: 'Read the first message', see: 'It says 我马上到，等我五分钟！ Mrs. Qiu: “他在路上。” He is on the way. She taps the screen to show you.' },
            {
              do: 'Say what he means',
              ask: 'What is the nephew saying?',
              replies: ['He arrived five minutes ago', 'He is almost here and needs five minutes', 'He is leaving in five minutes'],
              right: 1,
              why: '马上到 means almost there, and 等我五分钟 means wait for me five minutes.',
            },
            { do: 'Read the second message', see: 'It says 好的，我在门口。 门口 is door (门) plus mouth (口): the doorway. Mrs. Qiu says: “他到了门口。” He has reached the door.' },
            {
              do: 'Read the third message',
              ask: 'The last message is 你做的菜真好吃，666！ What does it mean?',
              replies: ['It is six o’clock', 'Six people are coming', 'Great: the dish you made is really tasty'],
              right: 2,
              why: '做的菜真好吃 means the dish you made is really tasty, and 666 is slang for great.',
            },
          ],
          record: 'Write a three-line text conversation in Chinese: someone arrives and the other is late.',
          after: 'A text is short, but every piece is a word you know. That is real reading.',
        },
      },
      {
        say: 'Now the news. A news story has a pattern. The headline says the main fact. The first sentence answers when, where, who and what.',
        board: {
          title: 'A news story',
          lines: [
            '标题 biāotí — headline: the main fact',
            '第一句 — when, where, who, what',
            '数字 + 单位 — 25公里, 40分钟',
            '“…”某某说 — a quote',
          ],
        },
      },
      {
        say: 'Here is a short story. It is made up for this class, but it is written the way real stories are. Read the headline first.',
        board: {
          title: '地铁十号线开通',
          lines: [
            '本市地铁十号线昨天正式开通。',
            '新线路全长二十五公里，共有二十个车站。',
            '市民从东站坐到西站，只要四十分钟。',
            '市长说：“新地铁会让大家出门更方便。”',
          ],
        },
      },
      { say: 'Step one: headline. 地铁 is subway, 十号线 is Line 10, 开通 is to open to traffic. A new subway line opened. You know the story before you read a line.' },
      { say: 'Then the rest: known words and anchors first. Underline what is left. Look those words up, and pick the meaning that fits the sentence.' },
      {
        say: 'Look up words, not single characters. You do not know 正式. Type zhengshi in a dictionary: formal, official. So 正式开通 is officially opened.',
        board: {
          title: 'Dictionary: three ways in',
          lines: [
            '1  type the pinyin',
            '2  draw the character with your finger',
            '3  radical + stroke count (a paper dictionary)',
            'Search for the whole WORD: 开通, not 开 and 通',
          ],
        },
      },
      {
        say: 'Mind the big numbers. Chinese counts in ten-thousands. 万, wàn, is 10,000. 三万 is 30,000, not 3,000. And 亿, yì, is a hundred million.',
        board: {
          title: 'Big numbers',
          lines: [
            '百 bǎi 100 · 千 qiān 1,000',
            '万 wàn 10,000 · 亿 yì 100,000,000',
            '三万 = 30,000 · 十万 = 100,000',
            '两百万 = 2,000,000',
          ],
        },
      },
      {
        check: {
          ask: 'A story says 这个城市有五十万人。 How many people live there?',
          replies: ['500,000', '50,000', '5,000,000', '5,000'],
          right: 0,
          why: '万 is 10,000. 五十万 is 50 × 10,000 = 500,000.',
        },
      },
      {
        check: {
          ask: 'In the story, how long is the ride from 东站 to 西站?',
          replies: ['Fourteen minutes', 'Forty minutes', 'Four hours'],
          right: 1,
          why: '四十分钟 is forty minutes. 十 is ten, 四十 is forty, and 分钟 means minutes.',
        },
      },
      {
        lab: {
          title: 'The Line 10 story',
          at: 2,
          intro: 'Come to the newspaper board. Old Zhang has pinned our short story. Read it step by step, with a dictionary.',
          steps: [
            { do: 'Read the headline', see: 'The headline is 地铁十号线开通. Old Zhang says: “标题先看。” Always read the headline first.' },
            {
              do: 'Say what happened',
              ask: 'What is the story about?',
              replies: ['A new subway line opening', 'A subway fare going up', 'A subway accident'],
              right: 0,
              why: '地铁 is subway, 十号线 is Line 10 and 开通 is to open to traffic.',
            },
            { do: 'Look up 正式', see: 'You type zhengshi into the dictionary: 正式, official, formal. Old Zhang nods: “昨天正式开通。” It officially opened yesterday.' },
            {
              do: 'Find the when',
              ask: 'Which word tells you WHEN it opened?',
              replies: ['正式', '昨天', '车站'],
              right: 1,
              why: '昨天 is yesterday. 正式 is a manner word (officially) and 车站 is a station.',
            },
            {
              do: 'Count the stations',
              ask: 'The text says 共有二十个车站. How many stations?',
              replies: ['Two', 'Twelve', 'Twenty'],
              right: 2,
              why: '二十 is two tens, twenty. 共有 means altogether there are.',
            },
            {
              do: 'Read the mayor’s quote',
              ask: 'What does the mayor say?',
              replies: ['The new subway is too costly', 'The subway will close at night', 'The new subway makes getting around more convenient'],
              right: 2,
              why: '市长说 introduces the quote. 让大家出门更方便 means makes it more convenient for everyone to go out.',
            },
          ],
          record: 'Write the whole story in one English sentence, then underline the three words you needed the dictionary for.',
          after: 'You have read a news story with a handful of lookups. Keep doing this a little each day.',
        },
      },
      { phrase: { text: '我马上到，等我五分钟。', say: 'Wǒ mǎshàng dào, děng wǒ wǔ fēnzhōng. · woh mah-shahng dow, dung woh woo fun-johng', means: 'I will be there soon, wait five minutes.' } },
      { phrase: { text: '收到，谢谢！', say: 'Shōudào, xièxie! · show-dow, shyeh-shyeh', means: 'Got it, thanks!' } },
      { phrase: { text: '你在吗？', say: 'Nǐ zài ma? · nee dzigh mah', means: 'Are you there?' } },
      { phrase: { text: '地铁十号线昨天开通了。', say: 'Dìtiě shí hào xiàn zuótiān kāitōng le. · dee-tyeh shrr how shyen dzwoh-tyen kigh-tohng luh', means: 'Subway Line 10 opened yesterday.' } },
      { speak: { text: '我马上到，等我五分钟。', say: 'Wǒ mǎshàng dào, děng wǒ wǔ fēnzhōng. · woh mah-shahng dow, dung woh woo fun-johng', means: 'I will be there soon, wait five minutes.' } },
      { speak: { text: '收到，谢谢！', say: 'Shōudào, xièxie! · show-dow, shyeh-shyeh', means: 'Got it, thanks!' } },
      { speak: { text: '地铁十号线昨天开通了。', say: 'Dìtiě shí hào xiàn zuótiān kāitōng le. · dee-tyeh shrr how shyen dzwoh-tyen kigh-tohng luh', means: 'Subway Line 10 opened yesterday.' } },
      { translate: { ask: 'Type in pinyin: Got it, thanks.', accept: ['Shōudào, xièxie!', 'shōudào xièxiè', 'shōudào xiè xie', '收到谢谢'], hint: 'shōudào + thanks' } },
      { translate: { ask: 'Type in pinyin: I will be there soon.', accept: ['Wǒ mǎshàng dào.', 'wǒ mǎshàng dào le', 'wǒ mǎshàng jiù dào', 'mǎshàng dào', '我马上到', '我马上就到', '马上到'], hint: 'I + mǎshàng + arrive' } },
      { listen: { text: '这个城市有三百万人。', ask: 'How many people live in this city?', replies: ['300,000', '3,000,000', '30,000'], right: 1, why: 'Zhège chéngshì yǒu sān bǎi wàn rén. 三百万 is 300 × 10,000 = 3,000,000.' } },
      { listen: { text: '我到了，你在哪儿？', ask: 'What does the speaker want to know?', replies: ['Where you are', 'What time it is', 'How much it costs'], right: 0, why: 'Wǒ dào le, nǐ zài nǎr? 到了 means arrived and 你在哪儿 means where are you.' } },
      { note: { prompt: 'Write the three steps you will follow the next time a headline has an unknown word.', example: '1 read the headline  2 underline unknown words  3 look up the whole word' } },
      { pause: PAUSE },
    ],
    recap: [
      'Texts are typed in pinyin, so typos sound alike (在 zài and 再 zài). Short replies: 嗯 哦 好的 收到 哈哈. Number slang: 88, 666, 520.',
      'A news story has a pattern: headline, a first sentence with who, what, when and where, numbers with units, and a quote with 说.',
      'Look up WORDS in a dictionary: type pinyin, draw the character, or use radical and strokes. Pick the meaning that fits.',
      'Big numbers count in ten-thousands: 万 is 10,000, so 五十万 is 500,000.',
    ],
    words: [
      { term: '短信 (duǎnxìn)', means: 'text message', say: 'dwahn-sheen' },
      { term: '微信 (Wēixìn)', means: 'WeChat', say: 'way-sheen' },
      { term: '收到 (shōudào)', means: 'received, got it', say: 'show-dow' },
      { term: '标题 (biāotí)', means: 'headline', say: 'byow-tee' },
      { term: '新闻 (xīnwén)', means: 'news', say: 'sheen-wen' },
      { term: '市民 (shìmín)', means: 'city residents', say: 'shrr-meen' },
      { term: '正式 (zhèngshì)', means: 'formal, official', say: 'jung-shrr' },
      { term: '开通 (kāitōng)', means: 'to open to traffic', say: 'kigh-tohng' },
      { term: '公里 (gōnglǐ)', means: 'kilometer', say: 'gohng-lee' },
      { term: '万 (wàn)', means: 'ten thousand', say: 'wahn' },
      { term: '字典 (zìdiǎn)', means: 'dictionary of characters', say: 'dzuh-dyen' },
      { term: '查 (chá)', means: 'to look up, to check', say: 'chah' },
    ],
    homework: {
      deed: 'Read a short Chinese news item with a dictionary',
      how: 'Choose a short news item or the first paragraph of a story, from a Chinese news site or the Chinese Wikipedia. Underline ten words you do not know and look each up as a word. Write the story in three sentences of English, and note the numbers and any quote.',
      link: 'https://www.bbc.com/zhongwen/simp',
    },
  },
];

export const EXAM = [
  {
    ask: 'You meet 湖. On the left is 氵 (water). On the right is 胡 (hú). Which guess is best?',
    replies: [
      'Something about speech, sounding like “hú”',
      'Something about water, sounding something like “hú”',
      'Something about food, sounding like “shuǐ”',
      'Something about a hand, sounding like “hú”',
    ],
    right: 1,
    why: '氵 is the meaning part, water, and 胡 gives the sound. 湖, hú, means a lake.',
  },
  {
    ask: 'In 请 (qǐng), which part plays which role?',
    replies: [
      'Both parts hint at the meaning',
      'Both parts hint at the sound',
      '讠 hints at the sound and 青 hints at the meaning',
      '讠 hints at the meaning (speech) and 青 hints at the sound',
    ],
    right: 3,
    why: '讠 is the speech part, the meaning hint, and 青 (qīng) gives the sound.',
  },
  {
    ask: 'Which statement about a sound part is NOT safe to rely on?',
    replies: [
      'It gives the exact tone and first letter every time',
      'It often sits on the right of the character',
      'It often gives the vowel',
      'It can help you make a first guess',
    ],
    right: 0,
    why: 'Pronunciation has drifted over time. The tone and first letter often differ, so the sound part is only a guide.',
  },
  {
    ask: 'Which is the best way to cut 他不是我的老师。 into words?',
    replies: [
      '他不 / 是我 / 的老 / 师',
      '他 / 不是我 / 的老师',
      '他 / 不 / 是 / 我 / 的 / 老师',
      '他不是 / 我的老 / 师',
    ],
    right: 2,
    why: 'The anchors 不, 是 and 的 cut the line. What is left is 他, 我 and 老师, and nothing is stranded.',
  },
  {
    ask: 'Why can 乒乓球拍卖完了 be read in two ways?',
    replies: [
      'It has a typing error',
      'Its characters can be grouped into words in more than one way',
      'It is written in traditional characters',
      'It has no verb',
    ],
    right: 1,
    why: 'It can be 乒乓球 / 拍卖 / 完了 (the auction is over) or 乒乓球拍 / 卖完了 (paddles sold out). Context decides.',
  },
  {
    ask: 'A menu lists 糖醋排骨. What is it most likely?',
    replies: [
      'Ribs in a sweet-and-sour sauce',
      'Steamed fish',
      'Cold noodles',
      'Fried rice',
    ],
    right: 0,
    why: '糖醋 is sweet-and-sour, and 排骨 is ribs.',
  },
  {
    ask: 'A train ticket reads G123, 二等座, 08:30开. What do you know?',
    replies: [
      'It is a bus in first class',
      'It is a slow train, standing room only',
      'It is a plane leaving at 8:30',
      'It is a high-speed train, a second-class seat, leaving at 8:30',
    ],
    right: 3,
    why: 'G marks a high-speed train, 二等座 is a second-class seat, and 开 after the time means departs.',
  },
  {
    ask: 'Which sign means no photos are allowed?',
    replies: ['营业中', '免费', '禁止拍照', '小心地滑'],
    right: 2,
    why: '禁止 means forbidden and 拍照 means to take a photo. 营业中 is open and 小心地滑 is a slippery-floor warning.',
  },
  {
    ask: 'A friend ends a message with 520. What is the likely hidden meaning?',
    replies: [
      'Five hundred twenty yuan',
      'I love you, because wǔ èr líng sounds like wǒ ài nǐ',
      'Goodbye',
      'Great job',
    ],
    right: 1,
    why: '520, wǔ èr líng, sounds like 我爱你, wǒ ài nǐ. Numbers are used as code in texts.',
  },
  {
    ask: 'A story says a city has 五十万 people. How many is that?',
    replies: ['500,000', '50,000', '5,000,000', '5,000'],
    right: 0,
    why: '万 is 10,000, so 五十万 is 50 × 10,000 = 500,000.',
  },
];
