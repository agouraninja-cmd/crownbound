// CHIN 102 — Everyday Life & First Characters. Professor Meilin Ouyang, the Four
// Tones Room in the Moon Gate Pavilion. The second Mandarin class: the first
// characters and stroke order (一二三 人 口 日 月 山 十 大), how characters are
// built from meaning parts and sound parts (radicals such as 女 and 氵, and
// 女 + 子 = 好), family and having (有, 没有, 个), and numbers, dates, time and
// the day's routine, with the time placed before the verb. The characters are
// simplified, as used in mainland China. A `say` line gives the pinyin first,
// then a plain-letter respelling. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin102-1',
    title: 'First characters: 一 二 三, 人, 口, 日, 月 and stroke order',
    minutes: 14,
    goals: [
      'Read and write ten first characters: 一二三 十 人 大 口 日 月 山',
      'Follow the basic rules of stroke order',
      'Count the strokes of a character',
    ],
    steps: [
      {
        say: '你好！Today you start to write. Chinese characters are not an alphabet. Each one stands for a word, or for a piece of one.',
        board: {
          title: 'CHIN 102 · First Characters',
          lines: [
            'A character (汉字 hànzi) is read as one syllable',
            'Most stand for a word, or part of one',
            'Written in a square, in a set order of strokes',
            'Ten characters today',
          ],
        },
      },
      { say: 'Some of the oldest began as pictures. 人 is a person seen from the side. 日 is the sun. 月 is a crescent moon. 山 is three peaks. 口 is a mouth.' },
      { say: 'Look at the oracle bone on the shelf. The signs cut into it are over three thousand years old. Some you can already recognize.' },
      { say: 'Today’s characters have been simplified over the centuries, so the pictures are fainter. Use them as memory helps, not as history.' },
      {
        say: 'The easiest first: the numbers one, two and three. They are just lines. Notice: the bottom line is the longest.',
        board: {
          title: 'One, two, three',
          lines: [
            '一  yī   one    1 stroke',
            '二  èr   two    2 strokes',
            '三  sān  three  3 strokes',
            '十  shí  ten    2 strokes (a cross)',
          ],
        },
      },
      { phrase: { text: '一 二 三', say: 'yī èr sān · ee are sahn', means: 'one, two, three' } },
      { phrase: { text: '十', say: 'shí · shrr (rising, tongue curled)', means: 'ten' } },
      { speak: { text: '一 二 三', say: 'yī èr sān · ee are sahn', means: 'one, two, three' } },
      {
        say: 'Now the rules of stroke order. They are not fussy. They make your handwriting fast and readable, and they apply to every character.',
        board: {
          title: 'Stroke order',
          lines: [
            '1. Top to bottom, left to right',
            '2. Across before down: 十',
            '3. Left slant before right slant: 人',
            '4. Outside first, close the box last: 日 口',
            '5. Middle before the sides: 山',
          ],
        },
      },
      // the first lab: Xiaoyu at the brush desk
      {
        lab: {
          title: 'Writing with the brush',
          at: 1,
          intro: 'Come to the brush desk. Xiaoyu has ink and paper ready. She will show you the order of strokes, and you can follow her brush.',
          steps: [
            { do: 'Write 一, 二 and 三 in a row', see: 'One line, left to right. Then two, the top one shorter. Then three, with the bottom line the longest. Xiaoyu nods: “很好！”' },
            {
              do: 'Write 十 as Xiaoyu does',
              ask: 'Xiaoyu says: “先写横，再写竖.” Which stroke goes first in 十?',
              replies: ['The line across', 'The line down'],
              right: 0,
              why: 'Across comes before down: 先写横 means first write the horizontal stroke, 再写竖 then the vertical.',
            },
            {
              do: 'Write 人, a person',
              ask: 'Which of its two strokes do you write first?',
              replies: ['The right stroke, falling to the right', 'The left stroke, falling to the left'],
              right: 1,
              why: 'The left slant comes before the right one. Like a person stepping out, left leg first.',
            },
            {
              do: 'Write 日, the sun',
              ask: 'Which stroke of 日 do you write last?',
              replies: ['The left side', 'The line that closes the bottom', 'The line across the top'],
              right: 1,
              why: 'In a box character you close the bottom last: left side, then top and right side, then the line inside, then the bottom.',
            },
            { do: 'Compare your 人 with Xiaoyu’s', see: 'Xiaoyu smiles. “这是“人”字。” This is the character for person. Her second stroke is longer and flatter than yours.' },
          ],
          record: 'Which character is hardest for you to write, and why? Write it five times, saying its sound.',
          after: 'The order you just learned works for thousands of characters. It is worth learning slowly now.',
        },
      },
      {
        say: 'Six more. 人 is person, 大 is big, 口 is mouth, 日 is sun or day, 月 is moon or month, and 山 is mountain. Count the strokes as you go.',
        board: {
          title: 'Six more characters',
          lines: [
            '人 rén  person   2 strokes',
            '大 dà   big      3 strokes',
            '口 kǒu  mouth    3 strokes',
            '日 rì  sun, day  4 strokes · 月 yuè moon, month  4',
            '山 shān mountain  3 strokes',
          ],
        },
      },
      { say: 'Look at 大: it is 人 with one more stroke across. A person with arms stretched wide: big. A memory help, and it works.' },
      { phrase: { text: '人', say: 'rén · ruhn (rising)', means: 'person' } },
      { phrase: { text: '口', say: 'kǒu · koh (low)', means: 'mouth' } },
      { phrase: { text: '日', say: 'rì · rrr (falling, tongue curled)', means: 'sun; day' } },
      { phrase: { text: '山', say: 'shān · shahn (high, level)', means: 'mountain' } },
      { say: '日 also means day and 月 also means month. They are the two most useful for dates, and you will meet them in lesson four.' },
      { say: 'Every character fits an invisible square, however many strokes it has. 一 and 山 are both the same size. Keep your squares even.' },
      { say: 'Counting strokes is a real skill: dictionaries can find a character by its number of strokes, so it is worth counting right.' },
      { speak: { text: '人', say: 'rén · ruhn (rising)', means: 'person' } },
      { speak: { text: '月', say: 'yuè · yweh (falling)', means: 'moon; month' } },
      { speak: { text: '大', say: 'dà · dah (falling)', means: 'big' } },
      {
        check: {
          ask: 'You write 十. Which stroke comes first?',
          replies: ['The line across', 'The line down', 'Either, it does not matter'],
          right: 0,
          why: 'Across before down. The order is a rule, not a choice, so everyone’s handwriting looks alike.',
        },
      },
      {
        check: {
          ask: 'Which character means “mountain”?',
          replies: ['人', '口', '日', '山'],
          right: 3,
          why: '山 shān is the mountain, three peaks. 人 is person, 口 mouth and 日 sun.',
        },
      },
      { translate: { ask: 'Type the pinyin for 三 (three), with the tone mark or number.', accept: ['sān', 'san1', 'san 1'], lenient: false, hint: 's + a + n, high and level' } },
      { translate: { ask: 'What does 山 mean? Type it in English.', accept: ['mountain', 'a mountain', 'the mountain', 'mountains'], hint: 'It has three peaks' } },
      { listen: { text: '山', ask: 'Which character’s sound did you hear?', replies: ['Mountain (shān)', 'Three (sān)', 'Person (rén)'], right: 0, why: 'It began with a curled sh and was high and level: shān, mountain. Sān, three, begins with a plain s.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write the ten characters, their sounds and stroke counts, as neatly as you can.', example: '一 yī 1 · 二 èr 2 · 三 sān 3 · 十 shí 2 · 人 rén 2 …' } },
      { say: 'Ten characters, and you can already write the numbers up to three and read “mountain” and “person”. Next time we see how they are built.' },
    ],
    recap: [
      'A character is read as one syllable. Many began as pictures: 人 person, 日 sun, 月 moon, 山 mountain, 口 mouth.',
      'You learned 一 二 三 十 人 大 口 日 月 山, with their sounds and stroke counts.',
      'Stroke order: top to bottom, left to right, across before down, left slant before right, close the box last.',
      'Count strokes carefully: 日 and 月 have four, 人 has two.',
    ],
    words: [
      { term: '一 (yī)', means: 'one', say: 'ee (high, level)' },
      { term: '二 (èr)', means: 'two', say: 'are (falling)' },
      { term: '三 (sān)', means: 'three', say: 'sahn' },
      { term: '十 (shí)', means: 'ten', say: 'shrr (rising)' },
      { term: '人 (rén)', means: 'person', say: 'ruhn (rising)' },
      { term: '大 (dà)', means: 'big', say: 'dah (falling)' },
      { term: '口 (kǒu)', means: 'mouth', say: 'koh (low)' },
      { term: '日 (rì)', means: 'sun; day', say: 'rrr (falling)' },
      { term: '月 (yuè)', means: 'moon; month', say: 'yweh (falling)' },
      { term: '山 (shān)', means: 'mountain', say: 'shahn' },
    ],
    homework: {
      deed: 'Write each of the ten characters ten times, in stroke order',
      how: 'On squared or lined paper, write 一 二 三 十 人 大 口 日 月 山 ten times each, saying the sound aloud. Check the stroke order for each in a free dictionary app, for example by typing the pinyin and watching its animation.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin102-2',
    title: 'How characters are built: 女 + 子 = 好, and what 氵 means',
    minutes: 14,
    goals: [
      'Spot the meaning part (radical) of a character',
      'Spot the sound part and use it to guess a sound',
      'Read and write about a dozen new characters, including 你好',
    ],
    steps: [
      {
        say: 'Characters are not random drawings. Almost all are built from parts, and parts repeat. Learn them, and a new character is a puzzle, not a wall.',
        board: {
          title: 'Characters are built from parts',
          lines: [
            'Meaning parts: radicals (部首 bùshǒu)',
            'Sound parts: hints at pronunciation',
            'Some join two meanings',
            'Most join a meaning and a sound',
          ],
        },
      },
      {
        say: 'The simplest kind joins two meanings. A woman and a child make “good”. Sun and moon together shine: bright.',
        board: {
          title: 'Two meanings joined',
          lines: [
            '女 + 子 = 好  hǎo  good',
            '日 + 月 = 明  míng bright',
            '人 + 木 = 休  xiū  rest',
            '木 + 木 = 林  lín  woods',
            '女 nǚ woman · 子 zǐ child · 木 mù tree',
          ],
        },
      },
      { say: 'The woman-and-child story is the classic way to remember 好. Scholars argue about its history, but it works as a memory help.' },
      { say: '休 is a person leaning on a tree: resting. Two trees make a grove, 林. You can build a picture from the parts you already know.' },
      { phrase: { text: '好', say: 'hǎo · how (low)', means: 'good' } },
      { phrase: { text: '明', say: 'míng · meeng (rising)', means: 'bright' } },
      { phrase: { text: '休', say: 'xiū · shyoh (high, level)', means: 'to rest' } },
      { speak: { text: '好', say: 'hǎo · how (low)', means: 'good' } },
      {
        say: 'Now the bigger family. A radical is the part that hints at meaning. It tells you the category: water, mouth, person, speech.',
        board: {
          title: 'Common radicals',
          lines: [
            '氵 water:  河 hé river · 海 hǎi sea',
            '口 mouth:  吃 chī eat · 吗 ma (question)',
            '亻 person: 你 nǐ you · 他 tā he',
            '讠 speech: 请 qǐng please · 说 shuō speak',
            '女 woman:  妈 mā mom · 她 tā she',
          ],
        },
      },
      { say: 'The three dots 氵 are a squeezed form of 水, shuǐ, water. Characters with it are about water, rivers, seas, washing and liquids.' },
      { say: 'The hand radical 扌 turns up in hitting, taking and pushing. The speech radical 讠 turns up in saying, asking and requesting.' },
      { say: 'Most characters have a meaning part and a sound part. The sound part is a real character that sounds, roughly, like the new one.' },
      {
        say: 'Here is the best example: 妈 is 女 for the meaning and 马 for the sound. 马 is mǎ, close to mā. 吗 and 骂 use 马 too.',
        board: {
          title: 'A meaning part + a sound part',
          lines: [
            '妈 mā  = 女 (woman) + 马 mǎ (sound)',
            '吗 ma  = 口 (mouth) + 马 mǎ (sound)',
            '骂 mà  = 口口 (shout) + 马 mǎ (sound)',
            '河 hé  = 氵 (water) + 可 kě (sound)',
            '海 hǎi = 氵 (water) + 每 měi (sound)',
          ],
        },
      },
      { say: 'The sound hint is close, not perfect. The tone may differ, even the first letter. Treat it as a good guess, never a rule.' },
      // the second lab: Xiaoyu sorts characters by their parts
      {
        lab: {
          title: 'Taking characters apart',
          at: 1,
          intro: 'Back to the brush desk. Xiaoyu has a stack of cards with characters you may never have seen. We will guess them from their parts.',
          steps: [
            { do: 'Watch Xiaoyu write 女 and 子 side by side', see: 'She joins them left and right into one square. “好！” she says. Woman on the left, child on the right. Each part is three strokes, six in all.' },
            {
              do: 'Look at the card 海',
              ask: 'Which part of 海 hints at its meaning, sea?',
              replies: ['The 每 on the right', 'The 氵 on the left'],
              right: 1,
              why: 'The three dots hint at water. The 每 on the right, měi, is the sound hint.',
            },
            {
              do: 'Xiaoyu shows a card you have never seen: 汗',
              ask: 'It has 氵 on the left. What kind of meaning do you guess?',
              replies: ['Something about people', 'Something about trees', 'Something about water or liquid', 'Something about animals'],
              right: 2,
              why: 'Good guess. 汗 hàn means sweat: a liquid. A radical will not give the exact word, but it narrows it down.',
            },
            {
              do: 'Another card: 妈 is 女 + 马, and 马 is mǎ',
              ask: 'What sound would you guess for 妈?',
              replies: ['mā', 'shū', 'qí'],
              right: 0,
              why: 'The sound part 马, mǎ, points to ma. The real word is mā: close, with a different tone.',
            },
            { do: 'Write 好 yourself', see: 'Left part first, then the right, as the left-to-right rule says. Xiaoyu’s 好 looks neat, and so does yours by the third try.' },
          ],
          record: 'Pick a character you know and name its two parts: which hints at meaning, which at sound?',
          after: 'That is how every Chinese reader guesses a new character. Eyes on the radical first, then the sound.',
        },
      },
      {
        say: 'One more family. 青 qīng is the sound part in 清 qīng, 请 qǐng and 晴 qíng. Each has its own radical, and so its own meaning.',
        board: {
          title: 'One sound part, three meanings',
          lines: [
            '清 qīng  clear  = 氵 water + 青',
            '请 qǐng  please = 讠 speech + 青',
            '晴 qíng  sunny  = 日 sun + 青',
            'Same sound hint, different radical',
          ],
        },
      },
      {
        say: 'So when you meet a new character, do four things: find the radical, find the sound part, guess the meaning and the sound, then check it.',
        board: {
          title: 'Guessing a new character',
          lines: [
            '1. Find the meaning part (radical)',
            '2. Find the sound part',
            '3. Guess the kind of word and the sound',
            '4. Check it in a dictionary app',
          ],
        },
      },
      { phrase: { text: '你好', say: 'nǐ hǎo · nee how', means: 'Hello' } },
      { say: 'Look: you can read 你好 now. 你 means you: 亻 hints at a person, and 尔 is an old, loose sound hint. So 你好 is “you good”: hello.' },
      { speak: { text: '你好', say: 'ní hǎo · nee how (first one rises)', means: 'Hello' } },
      { speak: { text: '明', say: 'míng · meeng (rising)', means: 'bright' } },
      {
        check: {
          ask: 'You meet a new character 泳 with 氵 on the left. What kind of meaning do you guess?',
          replies: ['Something about people', 'Something about trees', 'Something about water', 'Something about speech'],
          right: 2,
          why: '氵 is the water radical, so water is a good guess. 泳 yǒng means to swim.',
        },
      },
      {
        check: {
          ask: 'Which two parts make 明 míng, “bright”?',
          replies: ['口 + 日', '山 + 月', '日 + 月', '人 + 日'],
          right: 2,
          why: '日 sun and 月 moon together: bright. The sun-and-moon picture makes it easy to remember.',
        },
      },
      { translate: { ask: 'Type the pinyin for 好 (good), with the tone mark or a number.', accept: ['hǎo', 'hao3', 'hao 3'], lenient: false, hint: 'h + a + o, low tone' } },
      { translate: { ask: 'Type “hello” in pinyin, or in the two characters.', accept: ['nǐ hǎo', 'ni hao', 'ní hǎo', '你好', 'nihao'], hint: 'you + good' } },
      { listen: { text: '你好', ask: 'What did she say?', replies: ['Thank you', 'Goodbye', 'Hello'], right: 2, why: 'Nǐ hǎo is hello, said with the first syllable rising: ní hǎo.' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how 清, 请 and 晴 are alike and how they differ.',
          look: ['青', 'sound', 'qīng', 'radical', 'water', 'speech', 'sun'],
          model: 'All three have 青, qīng, as the sound part, so they sound alike. They differ in the radical: water, speech or sun gives each its meaning.',
        },
      },
      { say: 'From now on, every new character is built from pieces you know. Your reading will move faster than you expect.' },
    ],
    recap: [
      'Some characters join two meanings: 女 + 子 = 好, 日 + 月 = 明, 人 + 木 = 休.',
      'A radical hints at meaning: 氵 water, 口 mouth, 亻 person, 讠 speech, 女 woman.',
      'Most characters have a meaning part and a sound part: 妈 is 女 + 马 mǎ.',
      'To guess a new character, find the radical and the sound part, then check a dictionary.',
    ],
    words: [
      { term: '女 (nǚ)', means: 'woman; female', say: 'nyew (rounded lips)' },
      { term: '子 (zǐ)', means: 'child; son', say: 'dzuh (low)' },
      { term: '好 (hǎo)', means: 'good', say: 'how (low)' },
      { term: '木 (mù)', means: 'tree; wood', say: 'moo (falling)' },
      { term: '林 (lín)', means: 'woods, grove', say: 'leen (rising)' },
      { term: '明 (míng)', means: 'bright', say: 'meeng (rising)' },
      { term: '休 (xiū)', means: 'to rest', say: 'shyoh (high, level)' },
      { term: '水 (shuǐ)', means: 'water', say: 'shway (low)' },
      { term: '河 (hé)', means: 'river', say: 'huh (rising)' },
      { term: '海 (hǎi)', means: 'sea', say: 'high (low)' },
      { term: '你 (nǐ)', means: 'you', say: 'nee (low)' },
      { term: '马 (mǎ)', means: 'horse', say: 'mah (low)' },
      { term: '妈 (mā)', means: 'mom', say: 'mah (high, level)' },
      { term: '吗 (ma)', means: 'question word', say: 'mah (light)' },
    ],
    homework: {
      deed: 'Take apart ten characters into their radical and sound part',
      how: 'Pick ten characters from this lesson or from any Chinese text, product label or menu. For each, write its radical, say what kind of meaning it hints at, and guess its sound from the other part. Then check each in a free dictionary app.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin102-3',
    title: 'Family and having: 有, 没有 and the measure word 个',
    minutes: 14,
    goals: [
      'Name your close family members in Mandarin',
      'Say what you have and do not have with 有 and 没有',
      'Count people and things with 个',
    ],
    steps: [
      {
        say: 'Today you talk about people and what you have. The family comes first, because it is the first thing you are asked in real conversations.',
        board: {
          title: 'The family: 家 jiā',
          lines: [
            '爸爸 bàba — dad · 妈妈 māma — mom',
            '哥哥 gēge — older brother',
            '姐姐 jiějie — older sister',
            '弟弟 dìdi — younger brother',
            '妹妹 mèimei — younger sister',
          ],
        },
      },
      { say: 'Chinese has separate words for older and younger siblings. In everyday talk there is no plain “brother”. You say which. Age is built in.' },
      { say: 'The names double: 爸爸, 妈妈, 哥哥. The second syllable is light, a neutral tone, as in māma from CHIN 101.' },
      { phrase: { text: '哥哥', say: 'gēge · guh-guh (second one light)', means: 'older brother' } },
      { phrase: { text: '姐姐', say: 'jiějie · jyeh-jyeh (second one light)', means: 'older sister' } },
      { phrase: { text: '弟弟', say: 'dìdi · dee-dee (second one light)', means: 'younger brother' } },
      { phrase: { text: '妹妹', say: 'mèimei · may-may (second one light)', means: 'younger sister' } },
      {
        say: 'Four small words for people, built from radicals you know. 他 has 亻 and 她 has 女. Add 们 to make a plural.',
        board: {
          title: 'I, you, he, she, we',
          lines: [
            '我 wǒ I · 你 nǐ you',
            '他 tā he (亻 person) · 她 tā she (女 woman)',
            '们 men makes a plural',
            '我们 wǒmen we · 你们 nǐmen you all',
          ],
        },
      },
      { say: 'Say tā, and nobody can tell he from she. The written characters tell you. In speech, context does it.' },
      {
        say: 'Now the verb 有, yǒu: to have. To say you have something, put it after 有. Wǒ yǒu gēge: I have an older brother.',
        board: {
          title: '有 yǒu — to have',
          lines: [
            '我有哥哥。 Wǒ yǒu gēge.',
            '  I have an older brother.',
            '我没有哥哥。 Wǒ méiyǒu gēge.',
            '  I do not have an older brother.',
            'Not 不有: the “no” of 有 is 没有',
          ],
        },
      },
      { say: 'This is a rule worth memorizing: 不 negates most verbs, but not 有. For “have”, the “not” is méi, so méiyǒu.' },
      { say: 'Questions work as before: add ma. Nǐ yǒu mèimei ma? You answer with the verb: yǒu, or méiyǒu.' },
      { say: 'Watch the tones: wǒ yǒu and nǐ yǒu are two third tones in a row. The first rises, as in nǐ hǎo: wó yǒu, ní yǒu.' },
      { phrase: { text: '你有妹妹吗？', say: 'Nǐ yǒu mèimei ma? · nee yoh may-may mah', means: 'Do you have a younger sister?' } },
      { speak: { text: '你有妹妹吗？', say: 'Nǐ yǒu mèimei ma? · nee yoh may-may mah', means: 'Do you have a younger sister?' } },
      { speak: { text: '我没有哥哥。', say: 'Wǒ méiyǒu gēge · wuh may-yoh guh-guh', means: 'I do not have an older brother' } },
      {
        say: 'To count people or things, Chinese puts a measure word between the number and the noun. The most common is 个, gè.',
        board: {
          title: 'Counting with 个 gè',
          lines: [
            '一个哥哥  yí gè gēge — one older brother',
            '两个姐姐  liǎng gè jiějie — two older sisters',
            '三个人    sān gè rén — three people',
            'Number + 个 + noun',
            'With a measure word, “two” is 两 liǎng',
          ],
        },
      },
      { say: 'Remember yī from CHIN 101? Before the fourth tone of gè it becomes yí: yí gè. And in speech gè is often said light: ge.' },
      {
        say: 'One more. To ask how many people are in a family, use 几口人: jǐ kǒu rén. 口, the mouth, counts the members of a family.',
        board: {
          title: 'How big is your family?',
          lines: [
            '你家有几口人？',
            '  Nǐ jiā yǒu jǐ kǒu rén?',
            '我家有三口人。',
            '  Wǒ jiā yǒu sān kǒu rén.',
            '几 jǐ — how many (a small number)',
          ],
        },
      },
      { phrase: { text: '我家有三口人。', say: 'Wǒ jiā yǒu sān kǒu rén · wuh jyah yoh sahn koh run', means: 'There are three people in my family' } },
      // the third lab: family cards at the demonstration table
      {
        lab: {
          title: 'The family cards',
          at: 0,
          intro: 'Over to the demonstration table. I have laid out three small cards, each a person’s family in a sentence. Read them with me.',
          steps: [
            {
              do: 'Read the first card: 我家有三口人',
              ask: 'How many people are in this family?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'Sān kǒu rén is three people. 口 counts family members.',
            },
            {
              do: 'Read the second card: 我没有哥哥',
              ask: 'Does this person have an older brother?',
              replies: ['Yes', 'No'],
              right: 1,
              why: 'Méiyǒu means “do not have”. No older brother.',
            },
            {
              do: 'Read the third card: 我有两个姐姐，一个妹妹',
              ask: 'How many sisters in all?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'Two older sisters (liǎng gè jiějie) and one younger sister (yí gè mèimei): three.',
            },
            { do: 'Make your own card, aloud', see: 'You say, for example, “我有一个妹妹，没有哥哥。” I have a younger sister, and no older brother. Professor Ouyang nods and corrects one tone.' },
          ],
          record: 'Write your own family card in pinyin: who you have, and how many.',
          after: 'Family is the standard first topic. A few sentences like these will carry you through a first conversation.',
        },
      },
      {
        check: {
          ask: 'You have no younger brother. Which sentence is correct?',
          replies: ['Wǒ méiyǒu dìdi', 'Wǒ bù yǒu dìdi', 'Wǒ yǒu méi dìdi', 'Wǒ méi dìdi yǒu'],
          right: 0,
          why: 'The “no” of 有 is méi: méiyǒu. Bù yǒu is not used.',
        },
      },
      {
        check: {
          ask: 'How do you say “two older sisters”?',
          replies: ['Èr gè jiějie', 'Yí gè jiějie', 'Liǎng gè jiějie', 'Liǎng jiějie gè'],
          right: 2,
          why: 'With a measure word, two is liǎng: liǎng gè jiějie. The order is number, measure word, noun.',
        },
      },
      { translate: { ask: 'Type in pinyin: I have a younger sister.', accept: ['Wǒ yǒu yí gè mèimei.', 'wǒ yǒu yí gè mèimei', 'wo you yi ge meimei', 'wǒ yǒu mèimei', '我有一个妹妹', '我有妹妹'], hint: 'wǒ yǒu + younger sister' } },
      { translate: { ask: 'Type in pinyin: I do not have an older brother.', accept: ['Wǒ méiyǒu gēge.', 'wǒ méiyǒu gēge', 'wo meiyou gege', 'wǒ méi yǒu gēge', '我没有哥哥'], hint: 'wǒ méiyǒu + older brother' } },
      { listen: { text: '我有两个姐姐。', ask: 'How many older sisters does she have?', replies: ['One', 'Three', 'Two'], right: 2, why: 'Liǎng gè jiějie: two older sisters. Liǎng is two when counting things.' } },
      { speak: { text: '我有妹妹。', say: 'Wǒ yǒu mèimei · wuh yoh may-may', means: 'I have a younger sister' } },
      { pause: PAUSE },
      { note: { prompt: 'Write three sentences about your own family, in pinyin or characters.', example: 'Wǒ yǒu yí gè mèimei. Wǒ méiyǒu gēge. Wǒ jiā yǒu sān kǒu rén.' } },
      { say: 'You can now say who is in your family and who is not. That is real conversation. Next time: numbers, dates and your day.' },
    ],
    recap: [
      'Siblings are older or younger: gēge, jiějie, dìdi, mèimei. Parents are bàba and māma.',
      '有 means to have, and its “not” is 没有 méiyǒu, never 不有.',
      'Count with number + 个 + noun: yí gè gēge, liǎng gè jiějie. With a measure word, two is 两 liǎng.',
      'Ask the size of a family with 几口人: Nǐ jiā yǒu jǐ kǒu rén?',
    ],
    words: [
      { term: '家 (jiā)', means: 'home; family', say: 'jyah' },
      { term: '爸爸 (bàba)', means: 'dad', say: 'bah-bah' },
      { term: '妈妈 (māma)', means: 'mom', say: 'mah-mah' },
      { term: '哥哥 (gēge)', means: 'older brother', say: 'guh-guh' },
      { term: '姐姐 (jiějie)', means: 'older sister', say: 'jyeh-jyeh' },
      { term: '弟弟 (dìdi)', means: 'younger brother', say: 'dee-dee' },
      { term: '妹妹 (mèimei)', means: 'younger sister', say: 'may-may' },
      { term: '有 (yǒu)', means: 'to have', say: 'yoh (low)' },
      { term: '没有 (méiyǒu)', means: 'do not have', say: 'may-yoh' },
      { term: '个 (gè)', means: 'measure word for people and things', say: 'guh (falling)' },
      { term: '两 (liǎng)', means: 'two (before a measure word)', say: 'lyahng (low)' },
      { term: '几 (jǐ)', means: 'how many (a small number)', say: 'jee (low)' },
      { term: '口 (kǒu)', means: 'mouth; counts family members', say: 'koh (low)' },
    ],
    homework: {
      deed: 'Describe your family in Chinese, in five sentences',
      how: 'Write five sentences in pinyin or characters about your family: who you have (Wǒ yǒu …), who you do not (Wǒ méiyǒu …), and the size of the family (Wǒ jiā yǒu … kǒu rén). Say them aloud, then ask a friend Nǐ yǒu … ma?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin102-4',
    title: 'Numbers, dates and your day: time comes before the verb',
    minutes: 14,
    goals: [
      'Count from 0 to 99 and say any date or time',
      'Name the days of the week',
      'Put the time before the verb to describe your day',
    ],
    steps: [
      {
        say: 'Time for numbers, dates and your day. Chinese numbers are very regular. Learn ten, and you have a hundred.',
        board: {
          title: 'Numbers 0–10',
          lines: [
            '零 líng 0 · 一 yī 1 · 二 èr 2 · 三 sān 3',
            '四 sì 4 · 五 wǔ 5 · 六 liù 6 · 七 qī 7',
            '八 bā 8 · 九 jiǔ 9 · 十 shí 10',
            'You know 一二三十 already',
            'Hands can show 1–10 with one hand',
          ],
        },
      },
      { phrase: { text: '四 五 六', say: 'sì wǔ liù · suh woo lyoh', means: 'four, five, six' } },
      { phrase: { text: '七 八 九 十', say: 'qī bā jiǔ shí · chee bah jyoh shrr', means: 'seven, eight, nine, ten' } },
      {
        say: 'Past ten: the tens digit, then 十, then the ones digit. Eleven to nineteen skip the first digit: “ten-one”. Twenty-one is “two-ten-one”.',
        board: {
          title: 'Numbers up to 99',
          lines: [
            '11  十一 shíyī  ·  12  十二 shí’èr',
            '20  二十 èrshí  ·  21  二十一 èrshíyī',
            '35  三十五 sānshíwǔ',
            '99  九十九 jiǔshíjiǔ',
            '100  一百 yìbǎi',
          ],
        },
      },
      { say: 'In phone numbers, 一 is usually said yāo, so nobody mixes it up with qī, seven. That one you will hear in real life.' },
      { speak: { text: '三十五', say: 'sānshíwǔ · sahn-shrr-woo', means: 'thirty-five' } },
      {
        say: 'Dates go from big to small: year, month, day. A month is a number plus 月, a day is a number plus 号 in speech.',
        board: {
          title: 'Dates: big to small',
          lines: [
            '二零二七年 èr líng èr qī nián — 2027, digit by digit',
            '三月 sānyuè — March · 十二月 shí’èryuè — December',
            '八号 bā hào — the 8th (in speech) · 日 rì in writing',
            '三月八号 — March 8: month, then day',
          ],
        },
      },
      {
        say: 'The days of the week are 星期 xīngqī and a number. Monday is 星期一, Saturday is 星期六. Sunday is the odd one: 星期天, or 星期日.',
        board: {
          title: 'The week',
          lines: [
            '星期一 xīngqī yī — Monday',
            '星期二 Tuesday · 星期三 Wednesday',
            '星期四 Thursday · 星期五 Friday',
            '星期六 Saturday',
            '星期天 / 星期日 — Sunday',
          ],
        },
      },
      { say: 'In 星期一 the 一 stays yī, because it ends the word. Only before another syllable does 一 change, as in yí gè.' },
      { say: 'Three handy time words: 今天 jīntiān is today, 明天 míngtiān is tomorrow, 昨天 zuótiān is yesterday. Ask Jīntiān xīngqī jǐ? for the day.' },
      { phrase: { text: '今天星期五。', say: 'Jīntiān xīngqī wǔ · jin-tyen sheeng-chee woo', means: 'Today is Friday' } },
      { phrase: { text: '今天几号？', say: 'Jīntiān jǐ hào? · jin-tyen jee how', means: 'What is the date today?' } },
      { speak: { text: '星期五', say: 'xīngqī wǔ · sheeng-chee woo', means: 'Friday' } },
      {
        say: 'Now the clock. 点 diǎn is o’clock, 半 bàn is half, 分 fēn is minutes. And “two o’clock” is liǎng diǎn, never èr diǎn.',
        board: {
          title: 'The time',
          lines: [
            '三点 sān diǎn — 3:00',
            '三点半 sān diǎn bàn — 3:30',
            '三点十分 sān diǎn shí fēn — 3:10',
            '两点 liǎng diǎn — 2:00 (not èr)',
            '现在几点？ Xiànzài jǐ diǎn? — What time is it?',
          ],
        },
      },
      { say: 'For minutes, say the hour, then the minutes: qī diǎn èrshí is seven twenty. Adding 分 fēn is fine, as in sān diǎn shí fēn.' },
      {
        say: 'And now the big idea. In English you say “I get up at seven”. Chinese puts the time first and the action after: wǒ qī diǎn qǐchuáng.',
        board: {
          title: 'Time comes before the verb',
          lines: [
            'Wǒ + time + verb',
            '我七点起床。 Wǒ qī diǎn qǐchuáng.',
            '我明天去学校。 Wǒ míngtiān qù xuéxiào.',
            'Not: Wǒ qǐchuáng qī diǎn',
            'Big to small: 明天早上七点',
          ],
        },
      },
      { say: 'Some everyday verbs: 起床 qǐchuáng, to get up. 吃饭 chī fàn, to eat a meal. 去学校 qù xuéxiào, to go to school. 睡觉 shuìjiào, to sleep.' },
      { phrase: { text: '我七点起床。', say: 'Wǒ qī diǎn qǐchuáng · wuh chee dyen chee-chwahng', means: 'I get up at seven o’clock' } },
      { speak: { text: '我七点起床。', say: 'Wǒ qī diǎn qǐchuáng · wuh chee dyen chee-chwahng', means: 'I get up at seven' } },
      { speak: { text: '我明天去学校。', say: 'Wǒ míngtiān qù xuéxiào · wuh meeng-tyen choo shweh-shyow', means: 'I go to school tomorrow' } },
      // the fourth lab: the number hands and the day card at the market stall
      {
        lab: {
          title: 'Number hands and the date card',
          at: 2,
          intro: 'Come to the market stall. Uncle Bao settles prices with his hands, and he keeps a date card on the stall. Read him.',
          steps: [
            {
              do: 'Uncle Bao holds up three fingers',
              ask: 'Which number is he showing?',
              replies: ['Èr', 'Sān', 'Sì'],
              right: 1,
              why: 'Three fingers up: sān, three. Fingers 1 to 5 are easy to count.',
            },
            {
              do: 'He holds out his thumb and little finger',
              ask: 'Which number is that?',
              replies: ['Liù, six', 'Qī, seven', 'Bā, eight'],
              right: 0,
              why: 'Thumb and little finger out is six, liù. Signs for six to ten differ a little by region.',
            },
            {
              do: 'Read the date card on his stall: 三月八号',
              ask: 'Which date is it?',
              replies: ['March 8', 'August 3', 'March 3'],
              right: 0,
              why: 'Month first, then day: sān yuè bā hào, March 8. Big to small.',
            },
            {
              do: 'He says: 我六点起床',
              ask: 'When does Uncle Bao get up?',
              replies: ['At four', 'At six', 'At eight'],
              right: 1,
              why: 'Wǒ liù diǎn qǐchuáng: I get up at six. The time comes before the verb.',
            },
            { do: 'Ask him 现在几点？', see: 'Uncle Bao squints at the sun. “十二点！” he says. It is noon: shí’èr diǎn. He holds up an apple: lunch.' },
          ],
          record: 'Write your own day in three sentences with times, in pinyin: when you get up, go to class, and sleep.',
          after: 'You read his hands, his date card and his day. That is real Chinese: numbers, then time, then the action.',
        },
      },
      {
        check: {
          ask: 'Which number is 三十六?',
          replies: ['Thirty-six', 'Sixty-three', 'Three hundred six', 'Thirty-three'],
          right: 0,
          why: 'Three, ten, six: three tens and six, 36. Sixty-three would be 六十三.',
        },
      },
      {
        check: {
          ask: 'How do you say “I go to school at eight”?',
          replies: ['Wǒ qù xuéxiào bā diǎn', 'Wǒ bā diǎn qù xuéxiào', 'Qù wǒ bā diǎn xuéxiào', 'Bā diǎn xuéxiào wǒ qù'],
          right: 1,
          why: 'The time goes before the verb: Wǒ bā diǎn qù xuéxiào.',
        },
      },
      { translate: { ask: 'Type in pinyin: I get up at seven.', accept: ['Wǒ qī diǎn qǐchuáng.', 'wǒ qī diǎn qǐchuáng', 'wo qi dian qichuang', 'wǒ qī diǎn qǐ chuáng', '我七点起床'], hint: 'wǒ + time + verb' } },
      { translate: { ask: 'Type in pinyin: Today is Friday.', accept: ['Jīntiān xīngqī wǔ.', 'jīntiān xīngqī wǔ', 'jintian xingqiwu', 'jīntiān xīngqīwǔ', '今天星期五', 'jīntiān shì xīngqī wǔ', 'jintian shi xingqiwu', '今天是星期五'], hint: 'jīntiān + xīngqī + five' } },
      { listen: { text: '二十五', ask: 'What number did you hear?', replies: ['Fifty-two', 'Twenty-five', 'Fifteen'], right: 1, why: 'Èr shí wǔ: two-ten-five, 25. Fifty-two would begin with wǔ, five.' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain where time words go in a Chinese sentence, and how a date is ordered.',
          look: ['before', 'verb', 'year', 'month', 'day', 'big'],
          model: 'The time comes before the verb: Wǒ qī diǎn qǐchuáng. A date goes from big to small: year, month, day.',
        },
      },
      { say: 'That is the end of CHIN 102. You can read more than forty characters, talk about your family and tell the time. Next, CHIN 103 gets things done.' },
    ],
    recap: [
      'Numbers are regular: 零 一 二 三 四 五 六 七 八 九 十, then tens-digit + 十 + ones-digit: 三十五.',
      'Dates go big to small: 二零二七年三月八号. Weekdays are 星期 plus a number, and Sunday is 星期天.',
      'Time is told with 点, 半 and 分. Two o’clock is 两点.',
      'The time goes before the verb: Wǒ qī diǎn qǐchuáng; Wǒ míngtiān qù xuéxiào.',
    ],
    words: [
      { term: '今天 (jīntiān)', means: 'today', say: 'jin-tyen' },
      { term: '明天 (míngtiān)', means: 'tomorrow', say: 'meeng-tyen' },
      { term: '昨天 (zuótiān)', means: 'yesterday', say: 'dzwoh-tyen' },
      { term: '星期 (xīngqī)', means: 'week', say: 'sheeng-chee' },
      { term: '年 (nián)', means: 'year', say: 'nyen (rising)' },
      { term: '号 (hào)', means: 'day of the month (in speech)', say: 'how (falling)' },
      { term: '点 (diǎn)', means: 'o’clock', say: 'dyen (low)' },
      { term: '半 (bàn)', means: 'half', say: 'bahn (falling)' },
      { term: '分 (fēn)', means: 'minute', say: 'fun (high, level)' },
      { term: '几 (jǐ)', means: 'how many; which (small number)', say: 'jee (low)' },
      { term: '现在 (xiànzài)', means: 'now', say: 'shyen-dzigh' },
      { term: '起床 (qǐchuáng)', means: 'to get up', say: 'chee-chwahng' },
      { term: '吃饭 (chī fàn)', means: 'to eat a meal', say: 'chrr fahn' },
      { term: '睡觉 (shuìjiào)', means: 'to sleep', say: 'shway-jyow' },
    ],
    homework: {
      deed: 'Write your day’s schedule in Chinese with times',
      how: 'List at least five things you do tomorrow, each as Wǒ + time + verb, for example Wǒ qī diǎn qǐchuáng. Use the numbers you know and the verbs in this lesson. Then say the list aloud. Also write the numbers 一 to 十 in characters, checking each stroke order in a dictionary app.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which stroke do you write first in the character 十?',
    replies: ['The line across', 'The line down', 'Either one', 'The shorter stroke'],
    right: 0,
    why: 'Across before down. Stroke order is a rule that every writer follows.',
  },
  {
    ask: 'The character 海 (sea) has 氵 on the left. What does that part tell you?',
    replies: ['How it is pronounced', 'That it is about water', 'That it is a number', 'That it is a person'],
    right: 1,
    why: '氵 is the water radical, a hint of meaning. The sound hint is the other part, 每.',
  },
  {
    ask: 'Which character is built from 女 (woman) and 子 (child)?',
    replies: ['明', '休', '林', '好'],
    right: 3,
    why: '女 + 子 = 好, hǎo, good. 明 is sun and moon, 休 is a person and a tree, 林 is two trees.',
  },
  {
    ask: 'You have no older brother. Which sentence is correct?',
    replies: ['Wǒ méiyǒu gēge', 'Wǒ bù yǒu gēge', 'Wǒ yǒu méi gēge', 'Wǒ gēge méiyǒu bù'],
    right: 0,
    why: 'The “no” of 有 is méi, so méiyǒu. Bù yǒu is not used.',
  },
  {
    ask: 'How do you say “two sisters, both older” in Mandarin?',
    replies: ['Èr gè jiějie', 'Yí gè jiějie', 'Liǎng gè jiějie', 'Liǎng jiějie gè'],
    right: 2,
    why: 'Before a measure word, two is liǎng. Number, measure word, noun: liǎng gè jiějie.',
  },
  {
    ask: 'What is 四十二 in English?',
    replies: ['Twenty-four', 'Four hundred two', 'Forty-two', 'Fourteen'],
    right: 2,
    why: 'Four, ten, two: four tens and two, forty-two. Twenty-four would be 二十四.',
  },
  {
    ask: 'Which one is “March 8”?',
    replies: ['八月三号', '三月八号', '三八月号', '八号三月'],
    right: 1,
    why: 'Month, then day: sān yuè bā hào. A Chinese date goes from big to small.',
  },
  {
    ask: 'Which sentence means “I go to school at eight”?',
    replies: ['Wǒ qù xuéxiào bā diǎn', 'Qù wǒ bā diǎn xuéxiào', 'Bā diǎn xuéxiào wǒ qù', 'Wǒ bā diǎn qù xuéxiào'],
    right: 3,
    why: 'The time goes before the verb: wǒ bā diǎn qù xuéxiào.',
  },
  {
    ask: 'The characters 请 and 晴 both have 青 qīng. What is that part doing?',
    replies: ['It is the sound hint; both sound like qing', 'It is the radical; it gives the meaning', 'It means “clear” in both', 'It makes each a number'],
    right: 0,
    why: '青 is the sound part. The radicals (讠speech, 日 sun) give the meanings: please and sunny.',
  },
  {
    ask: 'Which is the correct word for “2:00” (two o’clock)?',
    replies: ['èr diǎn', 'yī diǎn', 'sān diǎn', 'liǎng diǎn'],
    right: 3,
    why: 'Two o’clock is liǎng diǎn. Èr is used in counting and in numbers like 12.',
  },
];
