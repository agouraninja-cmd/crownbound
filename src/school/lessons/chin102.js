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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chin102-5',
    title: 'More characters, and the stroke rules that cover them',
    minutes: 12,
    goals: [
      'Read and write eight more characters: 小 中 国 学 生 天 手 校',
      'Apply the stroke rules for boxes, middles and tops',
      'Count the strokes of a character from its parts',
    ],
    steps: [
      {
        say: 'Welcome. Unit one gave you ten characters and their parts. Unit two is practice: new characters, and the same rules, until your hand knows them.',
        board: {
          title: 'CHIN 102 · Unit 2: Practice',
          lines: [
            'Same rules, new characters',
            'A worked example, then you try one',
            'The mistakes people really make',
            'How to check your own work',
          ],
        },
      },
      {
        say: 'Here are eight new characters. Each is made of pieces you already know, or is simple enough to learn by shape. Say each one as you write it.',
        board: {
          title: 'Eight more characters',
          lines: [
            '小 xiǎo small  3 · 中 zhōng middle  4',
            '国 guó country  8 · 学 xué to study  8',
            '生 shēng to be born; life  5',
            '天 tiān sky, day  4 · 手 shǒu hand  4',
            '校 xiào school  10 (木 tree 4 + 交 6)',
          ],
        },
      },
      { say: '国 is a border, 囗, around 玉, jade. A country is treasure inside a wall. That is only a memory help, but it keeps the box and the inside straight.' },
      { say: '学 has three dots and a roof on top, and 子, a child, underneath: a child under a roof, learning. 校 is 木, a tree, beside 交, the sound part.' },
      { say: '天 is 大 with a line above it: a big person under the sky. 生 is a sprout pushing up out of the ground, which is why it means both “born” and “life”.' },
      { say: '手 is a hand with fingers spread. 小 is a small thing with two bits falling away from the middle. Silly pictures are fine: they are how memory works.' },
      { phrase: { text: '中国', say: 'Zhōngguó · jong-gwoh', means: 'China (“middle country”)' } },
      { phrase: { text: '学生', say: 'xuésheng · shweh-shung (second one light)', means: 'student' } },
      { phrase: { text: '大学', say: 'dàxué · dah-shweh', means: 'university' } },
      { phrase: { text: '小', say: 'xiǎo · shyow (low)', means: 'small' } },
      {
        say: 'Now the rules. You know five. Three more cover most of today’s characters, and you will use them for the rest of your life with characters.',
        board: {
          title: 'Three more stroke rules',
          lines: [
            '1. Box with a line through it: box first, line last (中)',
            '2. Small strokes in the middle first, then the sides (小)',
            '3. In 国 the inside goes in, then you close the box',
            'Top before bottom, as always: 学 then its 子',
          ],
        },
      },
      { say: 'A worked example. 中: left side, then top and right side, then the bottom. The box is closed. Last, the line down through the middle.' },
      { say: 'A second one. 国: left side, then top and right side, then the inside with its dot, and last the bottom line. Eight strokes in all.' },
      { say: 'Now you try, in the lab. Xiaoyu watches the order, not how pretty it is. A neat character with a wrong order will not stay neat when you write fast.' },
      {
        lab: {
          title: 'Brush practice: boxes and middles',
          at: 1,
          intro: 'Come to the brush desk. Xiaoyu will write 中 and 国 stroke by stroke. Watch the order, then say which stroke comes next.',
          steps: [
            {
              do: 'Watch Xiaoyu write 中',
              ask: 'The box is finished. Which stroke is left?',
              replies: ['The line down through the middle', 'The top of the box', 'A dot'],
              right: 0,
              why: 'A box with a line through it: the box comes first and the line through it last. 中 has four strokes.',
            },
            {
              do: 'Watch Xiaoyu write 小',
              ask: 'Which stroke does she write first?',
              replies: ['The left dot', 'The right dot', 'The middle stroke, straight down'],
              right: 2,
              why: 'The middle comes before the sides. Then the left dot, then the right dot: three strokes.',
            },
            {
              do: 'Write 国 yourself, slowly',
              ask: 'Xiaoyu points at the bottom line. When does it go in?',
              replies: ['First', 'Last, to close the box', 'Never; the box is open'],
              right: 1,
              why: 'Left side, top and right side, then the inside, and finally the bottom line closes the box. 国 has eight strokes.',
            },
            { do: 'Compare your 国 with hers', see: 'Her box is square and her inside strokes sit in the middle with air around them. Yours has the inside touching the left wall. Xiaoyu laughs: “很好，再写一次！” Very good, once more!' },
          ],
          record: 'Write 中 and 国 five times each. Which stroke do you most often put in the wrong place?',
          after: 'Boxes are the commonest shape in characters. Close them last, and keep the inside in the middle.',
        },
      },
      {
        say: 'Mistakes people really make: a box left open at the bottom, a missing dot in 学 (count them!), and a 生 with the wrong number of horizontal lines.',
        board: {
          title: 'Check your own writing',
          lines: [
            'Count the strokes: does your count match the list?',
            'Is the box closed? 中 国 日 口',
            'Does the inside stay in the middle?',
            'Same size squares, even spacing',
          ],
        },
      },
      { say: 'Count by parts: count each part, then add. If your total is not the dictionary’s, a stroke is missing or doubled.' },
      {
        solve: {
          title: 'Count the strokes',
          prompt: '学 has 8 strokes and 生 has 5. How many strokes are there in 学生, student, altogether?',
          answer: 13,
          unit: 'strokes',
          hints: ['Add the two counts.', '8 + 5.'],
          solution: '学 is 8 and 生 is 5, so 学生 is 8 + 5 = 13 strokes.',
          after: 'Good. Now count in your head the next time you write a word.',
        },
      },
      {
        check: {
          ask: 'You are writing 中. Which stroke comes last?',
          replies: ['The line down through the middle', 'The bottom of the box', 'The left side of the box', 'The top of the box'],
          right: 0,
          why: 'Box first, line last. If the line went first, the box would be hard to keep square.',
        },
      },
      {
        check: {
          ask: 'You see 校 with 木 on the left. What does 木 most likely hint at?',
          replies: ['Water', 'Wood or trees', 'Speech', 'The sun'],
          right: 1,
          why: '木 means tree or wood. 校 xiào, school, uses it with 交, the sound part. Radicals hint, they do not spell the meaning.',
        },
      },
      {
        check: {
          ask: 'Which one means “university”?',
          replies: ['小学', '中国', '学生', '大学'],
          right: 3,
          why: '大学 dàxué is big study: university. 小学 xiǎoxué is small study: elementary school.',
        },
      },
      { speak: { text: '中国', say: 'Zhōngguó · jong-gwoh', means: 'China' } },
      { speak: { text: '学生', say: 'xuésheng · shweh-shung', means: 'student' } },
      { speak: { text: '大学', say: 'dàxué · dah-shweh', means: 'university' } },
      { translate: { ask: 'Type the pinyin for 中国, or the English meaning.', accept: ['Zhōngguó', 'zhongguo', 'zhong1 guo2', 'zhong guo', 'China'], hint: 'zhong + guo' } },
      { translate: { ask: 'Type the English meaning of 学生.', accept: ['student', 'a student', 'students', 'the student'], hint: 'A person at school' } },
      { listen: { text: '大学', ask: 'Which word did you hear?', replies: ['University (dàxué)', 'Student (xuésheng)', 'Small (xiǎo)'], right: 0, why: 'Dà then xué, big study: dàxué. Xuésheng ends in a light syllable, and xiǎo has a low tone.' } },
      { pause: PAUSE },
      { note: { prompt: 'Pick three new characters. For each write its stroke count and a small picture or story that helps you remember it.', example: '国 8 — a wall around jade; a country is treasure inside a wall' } },
      { say: 'Eight characters more, and three more rules. Your count is eighteen now. Next lesson we go back to the parts and learn to look a character up.' },
    ],
    recap: [
      'New characters: 小 中 国 学 生 天 手 校, with 大学, 学生 and 中国 as words.',
      'Box with a line through: box first, line last. Small strokes: middle first. A box is closed last.',
      'Count strokes by parts: 校 is 木 (4) + 交 (6) = 10.',
      'Check your work: strokes counted, boxes closed, insides in the middle.',
    ],
    words: [
      { term: '小 (xiǎo)', means: 'small', say: 'shyow (low)' },
      { term: '中 (zhōng)', means: 'middle', say: 'jong (high, level)' },
      { term: '国 (guó)', means: 'country', say: 'gwoh (rising)' },
      { term: '学 (xué)', means: 'to study', say: 'shweh (rising)' },
      { term: '生 (shēng)', means: 'to be born; life', say: 'shung (high, level)' },
      { term: '天 (tiān)', means: 'sky; day', say: 'tyen (high, level)' },
      { term: '手 (shǒu)', means: 'hand', say: 'shoh (low)' },
      { term: '中国 (Zhōngguó)', means: 'China', say: 'jong-gwoh' },
      { term: '学生 (xuésheng)', means: 'student', say: 'shweh-shung' },
      { term: '大学 (dàxué)', means: 'university', say: 'dah-shweh' },
    ],
    homework: {
      deed: 'Write eight new characters five times each, then count strokes',
      how: '1. On squared paper, write 小 中 国 学 生 天 手 校 five times each, saying each sound aloud.\n2. For each character write its stroke count beside it.\n3. Look up the stroke order of any you are unsure of (type the character into a free dictionary site and watch its animation), and redo that one.\n4. Keep the page: you will use it again in Unit 4.',
      link: 'https://en.wiktionary.org/wiki/中',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chin102-6',
    title: 'Radicals at work: guess a character, then look it up',
    minutes: 12,
    goals: [
      'Use a radical and a sound part to guess a new character',
      'Name the common mistakes when guessing',
      'Look up an unknown character in a dictionary',
    ],
    steps: [
      {
        say: 'In lesson two you met radicals. Today you use them: you will meet characters you have never seen, make a guess, and then check yourself.',
        board: {
          title: 'More radicals',
          lines: [
            '口 mouth: 吃 chī eat · 喝 hē drink · 唱 chàng sing',
            '饣 food: 饭 fàn meal, rice',
            '讠 speech: 说 shuō say · 谢 xiè thank',
            '氵 water: 汤 tāng soup',
            '钅 metal: 钱 qián money',
          ],
        },
      },
      { say: '饭 is a good one. The food radical 饣 on the left means eating. The right side, 反 fǎn, is the sound part. Fǎn and fàn are nearly the same.' },
      { say: '钱, money, has the metal radical 钅. Coins were once metal, so it makes sense. And 汤, soup, has water on its left: soup is a liquid.' },
      { say: '说 and 谢 both have the speech radical 讠, a squeezed 言 yán, word. Saying and thanking are things you do with words. So 讠 is easy to remember.' },
      { say: 'The mouth radical 口 is everywhere: 吃 eat, 喝 drink, 唱 sing, and 吗 and the 叫 of 我叫. Anything a mouth does, or says, tends to carry it.' },
      { phrase: { text: '吃饭', say: 'chī fàn · chrr fahn', means: 'to eat a meal' } },
      { phrase: { text: '喝汤', say: 'hē tāng · huh tahng', means: 'to drink soup' } },
      { phrase: { text: '说', say: 'shuō · shwoh (high, level)', means: 'to say, to speak' } },
      { phrase: { text: '谢谢', say: 'xièxie · shyeh-shyeh (second one light)', means: 'thank you' } },
      { say: 'Say a guess aloud, not only in your head. Hearing 饭 as “fàn” makes the sound stick, and a wrong guess aloud is easy to correct.' },
      {
        say: 'Here is the method, in four steps. Say them aloud when you are stuck on a new character in a menu, a sign or a text message.',
        board: {
          title: 'Guess, then check',
          lines: [
            '1. Find the radical: what kind of word?',
            '2. Find the sound part: what might it sound like?',
            '3. Say your guess aloud, then write it down',
            '4. Check it in a dictionary app',
          ],
        },
      },
      {
        say: 'Four traps. A radical gives a category, not the word. The sound hint is close, not exact. The radical is not always on the left. Look-alikes exist.',
        board: {
          title: 'Four traps',
          lines: [
            'Radical = category, not the exact word',
            'Sound part = close, but tone or sound may differ',
            'Position varies: 国 outside, 想 below',
            'Look-alikes: 木 and 本, 日 and 目',
            'Always check before you trust your guess',
          ],
        },
      },
      {
        say: 'Three ways to look it up. Type the pinyin and pick the character. Draw it on your phone’s handwriting keyboard. Or find the radical, count the rest.',
        board: {
          title: 'Three ways to look it up',
          lines: [
            'Pinyin: type “fan”, pick 饭 from the list',
            'Handwriting: draw it on your phone, pick it',
            'Radical index: find 饣, then count the other strokes',
            'Check the tone: a character may have two sounds',
          ],
        },
      },
      { say: 'Practice. Xiaoyu has cards with characters you have never seen. Use the radical, make a guess, and she will tell you how close you were.' },
      {
        lab: {
          title: 'Sorting cards at the brush desk',
          at: 1,
          intro: 'Xiaoyu has a stack of cards. Each has a character you have not seen. Look at the radical, then guess the kind of word.',
          steps: [
            {
              do: 'Turn over the card 唱',
              ask: 'It has 口 on the left. What is your best guess?',
              replies: ['Something done with the mouth, like singing', 'Something about trees', 'Something about metal'],
              right: 0,
              why: 'The mouth radical points to eating, speaking, calling and singing. 唱 chàng means to sing. You could not know the exact word, but the category was right.',
            },
            {
              do: 'Turn over the card 钱',
              ask: 'It has 钅 on the left. What is your best guess?',
              replies: ['Something about water', 'Something made of metal, or money', 'Something about speech'],
              right: 1,
              why: '钅 is the metal radical. 钱 qián means money. Coins and metal go together.',
            },
            {
              do: 'Turn over the card 饭, and look at 反',
              ask: 'What does 反 fǎn do in 饭 fàn?',
              replies: ['It hints at the meaning', 'It hints at the sound', 'It is only decoration'],
              right: 1,
              why: 'Fǎn is close to fàn. The 饣 on the left says food; the 反 on the right says roughly how to say it.',
            },
            { do: 'Xiaoyu shows a card with a radical you do not know', see: 'You cannot guess it. Xiaoyu smiles: “没关系。” No problem. She types the pinyin into her phone, finds it in the list and shows you. Looking it up is not cheating; it is the method.' },
          ],
          record: 'In your own words: what can a radical tell you about a new character, and what can it not tell you?',
          after: 'A guess followed by a check is how every learner reads. After a few hundred, you will guess right most of the time.',
        },
      },
      {
        solve: {
          title: 'What the radical says',
          prompt: '汤 tāng, soup, has 氵 on the left. In one English word, what does this radical hint at?',
          answer: 'water',
          accept: ['Water', 'a liquid', 'liquid', 'liquids'],
          hints: ['It is three dots, a squeezed 水.', 'Soup is a kind of liquid.'],
          solution: '氵 is the squeezed form of 水 shuǐ, water. It hints at water and liquids, so a character with it is likely about water or a liquid.',
          after: 'Right. A good hint, not a full answer.',
        },
      },
      {
        check: {
          ask: 'You see a new character 喝 with 口 on the left. Which guess fits best?',
          replies: ['A kind of tree', 'A body of water', 'Something done with the mouth', 'A metal'],
          right: 2,
          why: '口 points to mouth actions. 喝 hē means to drink: the mouth again.',
        },
      },
      {
        check: {
          ask: 'A friend says 吗 and 妈 look similar. Why?',
          replies: ['They share the sound part 马', 'They share the radical 女', 'They share the radical 口', 'They are the same character'],
          right: 0,
          why: 'Both have 马 mǎ as the sound part. The radicals differ: 口 for the question word, 女 for mother.',
        },
      },
      {
        check: {
          ask: 'You guessed a character’s meaning from its radical. What is the next step?',
          replies: ['Write it on a form at once', 'Never use it again', 'Check it in a dictionary app', 'Ask no one'],
          right: 2,
          why: 'A radical gives a category. Checking turns a guess into knowledge, and takes ten seconds.',
        },
      },
      { speak: { text: '吃饭', say: 'chī fàn · chrr fahn', means: 'to eat a meal' } },
      { speak: { text: '喝汤', say: 'hē tāng · huh tahng', means: 'to drink soup' } },
      { speak: { text: '谢谢', say: 'xièxie · shyeh-shyeh', means: 'thank you' } },
      { translate: { ask: 'Type the English meaning of 吃饭.', accept: ['to eat', 'eat', 'to eat a meal', 'eat a meal', 'eating'], hint: 'Eat + meal' } },
      { translate: { ask: 'Type in pinyin: thank you.', accept: ['xièxie', 'xiexie', 'xie4xie', 'xie4 xie', '谢谢'], hint: 'Starts with x, like sh' } },
      { listen: { text: '钱', ask: 'Which character’s sound did you hear?', replies: ['Money (qián)', 'Soup (tāng)', 'Meal (fàn)'], right: 0, why: 'Qián begins with a puff of air, “ch”, and rises. Tāng is high and level and fàn falls.' } },
      { pause: PAUSE },
      { explain: { ask: 'Explain how you would guess a character you have never seen, and what could go wrong.', look: ['radical', 'sound', 'category', 'check', 'dictionary'], model: 'Find the radical for the kind of word, then the sound part for the likely sound, say the guess aloud, and check it in a dictionary. A radical is only a category and the sound may differ.' } },
      { say: 'Next time you pass a menu or a label, try the method. You will be surprised how many you can guess.' },
      { say: 'A last tip. Keep a small list of the characters you looked up, with their radical. Your own list is a better textbook than any other.' },
    ],
    recap: [
      'Radicals: 口 mouth, 饣 food, 讠 speech, 氵 water, 钅 metal. They give a category, not the word.',
      'Sound parts are close, not exact: 反 fǎn in 饭 fàn.',
      'Method: radical, sound part, say your guess, check in a dictionary.',
      'Look up by pinyin, by handwriting, or by radical and stroke count.',
    ],
    words: [
      { term: '吃 (chī)', means: 'to eat', say: 'chrr (high, level)' },
      { term: '喝 (hē)', means: 'to drink', say: 'huh (high, level)' },
      { term: '饭 (fàn)', means: 'meal; cooked rice', say: 'fahn (falling)' },
      { term: '说 (shuō)', means: 'to say, to speak', say: 'shwoh (high, level)' },
      { term: '谢谢 (xièxie)', means: 'thank you', say: 'shyeh-shyeh' },
      { term: '汤 (tāng)', means: 'soup', say: 'tahng (high, level)' },
      { term: '钱 (qián)', means: 'money', say: 'chyen (rising)' },
      { term: '唱 (chàng)', means: 'to sing', say: 'chahng (falling)' },
    ],
    homework: {
      deed: 'Find ten characters in real life and guess each from its radical',
      how: '1. Collect ten different characters from a menu, a food label, a news site or an app (a photo or a screenshot works).\n2. For each, write the radical, the kind of meaning you guess, and a sound guess.\n3. Look each one up in a free dictionary and mark each guess right or wrong.\n4. Keep your list: notice which radicals you guessed best.',
      link: 'https://www.mdbg.net/chinese/dictionary',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chin102-7',
    title: 'Describing a family: 两 or 二, 几, 岁 and 和',
    minutes: 12,
    goals: [
      'Describe your family in four or five sentences',
      'Choose 两 or 二, and put 也 and 没有 in the right place',
      'Ask and say how old someone is',
    ],
    steps: [
      {
        say: 'In lesson three you learned 有 and 个. Today you put them to work: describe a whole family in a few sentences, the way you would to a new friend.',
        board: {
          title: 'A family, in sentences',
          lines: [
            '我家有五口人。 Wǒ jiā yǒu wǔ kǒu rén.',
            '我有两个姐姐和一个弟弟。',
            '我没有哥哥。',
            '我也有一个妹妹。 Wǒ yě yǒu yí gè mèimei.',
          ],
        },
      },
      { say: 'Look at the new words. 和, hé, means “and” and joins nouns, never whole sentences. 也, yě, means “also” and goes before the verb.' },
      {
        say: 'Ages too. Add 岁, suì, after the number: Wǒ èrshí suì. Ask a young child Nǐ jǐ suì? Ask anyone older Nǐ duō dà? Jǐ suì to an adult sounds childish.',
        board: {
          title: 'Age: 岁 suì',
          lines: [
            '我二十岁。 Wǒ èrshí suì. I am 20.',
            '他今年五岁。 Tā jīnnián wǔ suì. He is 5 this year.',
            '你几岁？ Nǐ jǐ suì? (to a young child)',
            '你多大？ Nǐ duō dà? (to an adult)',
          ],
        },
      },
      { say: 'Why 几 for a young child? 几 asks a small number, up to about ten. For anyone older, 多大 literally asks “how big?” Treat it as one chunk.' },
      { say: 'The family words from lesson three come back: 爸爸, 妈妈, 哥哥, 姐姐, 弟弟, 妹妹. The newcomers are 孩子, child, and 一家人, a family together.' },
      { say: 'Describing a family goes in order: how many people, who they are, then ages. That order keeps four short sentences easy to say.' },
      { say: 'And 和 joins nouns only. Use it in 爸爸和妈妈, mom and dad. To join two whole sentences, simply say them one after another.' },
      { phrase: { text: '我家有五口人。', say: 'Wǒ jiā yǒu wǔ kǒu rén · wuh jyah yoh woo koh run', means: 'There are five people in my family' } },
      { phrase: { text: '我有两个姐姐和一个弟弟。', say: 'Wǒ yǒu liǎng gè jiějie hé yí gè dìdi', means: 'I have two older sisters and a younger brother' } },
      { phrase: { text: '你多大？', say: 'Nǐ duō dà? · nee dwoh dah', means: 'How old are you? (to anyone older than a young child)' } },
      { phrase: { text: '我二十岁。', say: 'Wǒ èrshí suì · wuh are-shrr sway', means: 'I am twenty years old' } },
      {
        say: 'Now the mistakes. They come in the same four places every time. Say each correction aloud. You must learn to catch these in your own work.',
        board: {
          title: 'Four classic mistakes',
          lines: [
            '二个姐姐 → 两个姐姐  (two things: 两)',
            '我有不弟弟 → 我没有弟弟  (no “have”: 没有)',
            '我有两姐姐 → 我有两个姐姐  (do not drop 个)',
            '我有也哥哥 → 我也有哥哥  (“also” before the verb)',
          ],
        },
      },
      {
        say: 'One more rule for 二 and 两. Counting aloud, use 二: yī, èr, sān. Before 个 or another measure word, use 两. In twenty-two you still say èrshí’èr.',
        board: {
          title: '二 or 两?',
          lines: [
            'Counting: 一 二 三 (yī èr sān)',
            'Before 个 or a measure word: 两个 liǎng gè',
            'Inside bigger numbers: 二十二 èrshí’èr',
            '“Second”: 第二 dì’èr, with 二',
          ],
        },
      },
      { say: 'Now a short drill. Say these aloud: 两个姐姐, 两个人, 两口人. The word is always 两 before the measure word, and the lab will test it.' },
      {
        lab: {
          title: 'Talking with Uncle Bao',
          at: 2,
          intro: 'Come to the fruit stall. Uncle Bao likes to chat about families while you pick apples. Listen to what he says and answer.',
          steps: [
            {
              do: 'Uncle Bao asks: “你家有几口人？”',
              ask: 'Your family is you, your mom, your dad and one older sister. How do you answer?',
              replies: ['我家有三口人。', '我家有四口人。', '我家有两口人。'],
              right: 1,
              why: 'Four people: you, mom, dad and your sister. 口 counts family members: 四口人.',
            },
            {
              do: 'He asks: “你有哥哥吗？” You have two older sisters and no brother',
              ask: 'Which answer is correct?',
              replies: ['我有不哥哥。', '我没有哥哥。', '我有哥哥没。'],
              right: 1,
              why: '没有 is the “no” of 有. 我没有哥哥, with the nothing you lack right after it.',
            },
            {
              do: 'He says: “我有两个孩子。” Show him you understood',
              ask: 'How many children does Uncle Bao have?',
              replies: ['One', 'Two', 'Three'],
              right: 1,
              why: 'Liǎng gè háizi: two children. 孩子 háizi means child or children, the same word for one or many.',
            },
            { do: 'Say: “我也有两个姐姐。”', see: 'Uncle Bao laughs and hands you an apple. “我也有两个姐姐！” He has two older sisters too. Because you used 也 before the verb, he knew right away that you meant “me too”.' },
          ],
          record: 'Write three true sentences about your own family, using 有, 个 and one use of 也 or 和.',
          after: 'You just had a real conversation. A family is one of the first topics anywhere.',
        },
      },
      {
        solve: {
          title: 'How many in the family?',
          prompt: '我家有爸爸、妈妈、两个姐姐和我。 How many people are in the family?',
          answer: 5,
          accept: ['五', 'five'],
          unit: 'people',
          hints: ['Count dad, mom, the two sisters and the speaker.', '1 + 1 + 2 + 1.'],
          solution: 'Dad 1, mom 1, two older sisters 2 and “me” 1: 5 people, so 我家有五口人.',
        },
      },
      {
        solve: {
          title: 'How much older?',
          prompt: '弟弟十岁。 哥哥二十五岁。 How many years older is 哥哥?',
          answer: 15,
          unit: 'years',
          hints: ['Subtract the younger age from the older.', '25 − 10.'],
          solution: '二十五 is 25 and 十 is 10. 25 − 10 = 15, so the older brother is fifteen years older.',
        },
      },
      {
        check: {
          ask: 'Which is correct for “I have two younger sisters”?',
          replies: ['我有二个妹妹。', '我有两妹妹。', '我有妹妹两。', '我有两个妹妹。'],
          right: 3,
          why: 'Two things take 两, and the measure word 个 must follow. 二个 is wrong; 两妹妹 forgets 个.',
        },
      },
      {
        check: {
          ask: 'You want to say “I also have a younger brother.” Which is right?',
          replies: ['我也有一个弟弟。', '我有也一个弟弟。', '我有一个弟弟也。', '也我有一个弟弟。'],
          right: 0,
          why: '也 goes right before the verb. As time words do, it sits early in the sentence, never at the end.',
        },
      },
      { speak: { text: '你几岁？', say: 'Nǐ jǐ suì? · nee jee sway', means: 'How old are you? (to a young child)' } },
      { speak: { text: '我没有哥哥。', say: 'Wǒ méiyǒu gēge · wuh may-yoh guh-guh', means: 'I do not have an older brother' } },
      { speak: { text: '我也有一个妹妹。', say: 'Wǒ yě yǒu yí gè mèimei · wuh yeh yoh yee guh may-may', means: 'I also have a younger sister' } },
      { translate: { ask: 'Type in pinyin: I am twenty years old.', accept: ['Wǒ èrshí suì.', 'wo ershi sui', 'wǒ èrshí suì', 'wo er shi sui', '我二十岁'], hint: 'wo + 20 + sui' } },
      { translate: { ask: 'Type in pinyin: I have two older sisters.', accept: ['Wǒ yǒu liǎng gè jiějie.', 'wo you liang ge jiejie', 'wǒ yǒu liǎng gè jiějie', 'wo you liang ge jie jie', '我有两个姐姐'], hint: 'liang, not er' } },
      { listen: { text: '我今年二十五岁。', ask: 'How old is the speaker?', replies: ['Fifteen', 'Twenty-five', 'Fifty-two'], right: 1, why: 'Èrshíwǔ suì is twenty-five. Fifteen would be shíwǔ, with no èr first.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write four sentences about your family or a family you know, in pinyin or characters. Use 有, 个, 和 or 也, and one age.', example: '我家有四口人。我有一个姐姐。我二十岁。' } },
      { say: 'Four sentences about your family is a real skill: it is what you say first to a classmate, a host or a coworker. You are ready for it.' },
      { say: 'Next you will tell time and date the same way: with practice and a check. Keep your sentences, because Unit four will use them.' },
    ],
    recap: [
      '两 before a measure word (两个), 二 for counting aloud. 个 stays: 两个姐姐, not 两姐姐.',
      '没有 is the “no” of 有; 也 (also) goes before the verb; 和 joins nouns.',
      'Ask a young child 你几岁？ and anyone older 你多大？ Say your own age with 岁: 我二十岁.',
      'Count a family with 口: 我家有四口人.',
    ],
    words: [
      { term: '岁 (suì)', means: 'years old', say: 'sway (falling)' },
      { term: '和 (hé)', means: 'and (joins nouns)', say: 'huh (rising)' },
      { term: '也 (yě)', means: 'also, too', say: 'yeh (low)' },
      { term: '孩子 (háizi)', means: 'child, children', say: 'high-dz' },
      { term: '今年 (jīnnián)', means: 'this year', say: 'jin-nyen' },
      { term: '两 (liǎng)', means: 'two (before a measure word)', say: 'lyahng (low)' },
      { term: '几 (jǐ)', means: 'how many (a small number)', say: 'jee (low)' },
      { term: '多大 (duō dà)', means: 'how old (to anyone older than a child)', say: 'dwoh dah' },
    ],
    homework: {
      deed: 'Describe a family in five sentences and read them to someone',
      how: '1. Write five sentences about your own family (or a friend’s, or a TV family) using 有, 个, 和, 也 and one age with 岁.\n2. Check each against the four classic mistakes: 两 or 二, 没有, 个, 也.\n3. Read them aloud to a person or record yourself on your phone.\n4. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chin102-8',
    title: 'Clock and calendar practice: 刻, 零 and the right order',
    minutes: 12,
    goals: [
      'Say any time to the minute, with 点, 刻 and 零',
      'Write a full date in the right order',
      'Build a day plan with the time before the verb',
    ],
    steps: [
      {
        say: 'Lesson four gave you the pattern: time words come before the verb. Today is clock and calendar drills, until the order feels as natural as in English.',
        board: {
          title: 'Telling the time',
          lines: [
            '3:00 三点  · 2:00 两点 (not 二点)',
            '3:15 三点一刻 or 三点十五分',
            '3:30 三点半',
            '3:45 三点三刻 or 三点四十五分',
            '10:05 十点零五分 (the 零 holds the zero)',
          ],
        },
      },
      { say: 'First a quick review of numbers, because every time uses them. Say 一 to 十 aloud once. Then twelve is 十二 and twenty-five is 二十五.' },
      { say: '刻, kè, is a quarter of an hour: one 刻 is 15 minutes, three 刻 are 45. Many people just say the minutes: 三点十五分 is also fine.' },
      { say: 'Two traps. At two o’clock use 两点, never 二点. And with a single-digit minute, say 零: 十点零五分, ten-oh-five. Without it, 10:05 and 10:50 are easy to mix up.' },
      { phrase: { text: '现在三点一刻。', say: 'Xiànzài sān diǎn yí kè · shyen-dzigh sahn dyen yee kuh', means: 'It is a quarter past three now' } },
      { phrase: { text: '两点半', say: 'liǎng diǎn bàn · lyahng dyen bahn', means: 'half past two' } },
      { phrase: { text: '十点零五分', say: 'shí diǎn líng wǔ fēn · shrr dyen leeng woo fun', means: 'ten-oh-five' } },
      { phrase: { text: '早上', say: 'zǎoshang · dzow-shahng', means: 'early morning' } },
      {
        say: 'Now parts of the day. 上午 is the morning until noon, 中午 noon, 下午 the afternoon, 晚上 the evening. They go before the clock time, not after it.',
        board: {
          title: 'Parts of the day',
          lines: [
            '早上 zǎoshang  early morning',
            '上午 shàngwǔ  morning · 中午 zhōngwǔ  noon',
            '下午 xiàwǔ  afternoon · 晚上 wǎnshang  evening',
            '下午三点 = 3 PM (not 三点下午)',
            'And the day: 星期天 xīngqītiān  Sunday',
          ],
        },
      },
      {
        say: 'The date goes from the biggest to the smallest: year, month, day, then weekday. Years are said digit by digit. 2026 is èr líng èr liù nián.',
        board: {
          title: 'The date: big to small',
          lines: [
            '二〇二六年十二月四号 星期五',
            'èr líng èr liù nián shí’èr yuè sì hào',
            'Year, month, day, weekday',
            '月 and 号 follow the number: 四月, 五号',
            'No “the 4th of”: the number alone',
          ],
        },
      },
      { say: 'In writing, the day is often 日 rì rather than 号 hào. In speech 号 is far more common. Both are correct and mean the same thing.' },
      {
        say: 'Now put it together. A sentence about your day has three pieces in a fixed order: who, when, then what. The time never comes after the verb.',
        board: {
          title: 'Who, when, what',
          lines: [
            '我 + 早上七点 + 起床',
            '我 + 中午十二点 + 吃饭',
            '我 + 晚上十点半 + 睡觉',
            'Time before the verb, every time',
          ],
        },
      },
      { say: 'The time can also lead the sentence: 早上七点我起床. Both are fine. What is never fine is putting it last, the way English does.' },
      { say: 'Mistakes at the clock to watch for: 二点, forgotten 零, the time after the verb, and the date backwards. Check your own work for those four.' },
      {
        lab: {
          title: 'Setting the clock',
          at: 0,
          intro: 'Come to the demonstration table. There is a clock with movable hands and a card with a day plan. We will read both aloud.',
          steps: [
            {
              do: 'Move the hands to 3:45',
              ask: 'Which way do you say this time?',
              replies: ['三点三刻', '三点一刻', '四点三刻'],
              right: 0,
              why: 'Three quarters past three is 三点三刻, or 三点四十五分. 一刻 is only 15 minutes.',
            },
            {
              do: 'Move the hands to 2:00 and read them',
              ask: 'Which is correct?',
              replies: ['二点', '两点', '零点'],
              right: 1,
              why: 'Before 点 the number two is 两: 两点. 二点 is a very common mistake.',
            },
            {
              do: 'Move the hands to 10:05',
              ask: 'In the careful form of 10:05, what comes between 点 and 五?',
              replies: ['Nothing', '零', '半'],
              right: 1,
              why: 'The 零 holds the zero of 05. 十点零五分 is ten-oh-five. In fast speech people sometimes drop it, but on a form or a schedule, write it.',
            },
            { do: 'Read the day-plan card aloud', see: 'It says: 我早上七点起床，上午八点去学校，晚上十点睡觉。 You read it slowly: each time sits before its verb. Xiaoyu gives a thumbs up.' },
          ],
          record: 'Write the times of three things you do today, in Chinese, as 晚上七点吃饭 does.',
          after: 'You can now read a clock aloud in Chinese. Real life uses it all day.',
        },
      },
      {
        solve: {
          title: 'Three quarters',
          prompt: '九点三刻 is what time? Type it in numbers, for example 9:15.',
          answer: '9:45',
          accept: ['945', '9.45', '09:45', '9:45 am', 'nine forty-five'],
          hints: ['Each 刻 is 15 minutes.', 'Three quarters is 45 minutes.'],
          solution: '三刻 is 3 × 15 = 45 minutes. 九点三刻 is 9:45. The same as 九点四十五分.',
        },
      },
      {
        solve: {
          title: 'When does it end?',
          prompt: 'The class starts at 下午两点半 and lasts one hour. At what time, in numbers like 4:00, does it end?',
          answer: '3:30',
          accept: ['330', '3.30', '03:30', '3:30 pm', '15:30', 'half past three'],
          hints: ['下午两点半 is 2:30 in the afternoon.', 'Add one hour.'],
          solution: '两点半 is 2:30. One hour later is 3:30, which is 下午三点半.',
        },
      },
      {
        check: {
          ask: 'Which is the correct way to say 8:30 in the morning?',
          replies: ['上午八点半', '八点半上午', '半八点上午', '上午半八'],
          right: 0,
          why: 'The part of the day comes first, then the clock time. 八点半 is half past eight.',
        },
      },
      {
        check: {
          ask: 'Which is correct for “I eat dinner at seven in the evening”?',
          replies: ['我吃饭晚上七点。', '晚上七点我吃饭。', '我吃饭七点晚上。', '吃饭我晚上七点。'],
          right: 1,
          why: 'The time comes before the verb, often right after the subject: 我晚上七点吃饭 is just as good. Time never follows the verb.',
        },
      },
      {
        check: {
          ask: 'How do you read 3:05?',
          replies: ['三点五十分', '三点零五分', '三点半五', '三点五刻'],
          right: 1,
          why: 'With a one-digit minute, put 零 before it: 三点零五分, three-oh-five. 五刻 would be 75 minutes.',
        },
      },
      { speak: { text: '现在两点半。', say: 'Xiànzài liǎng diǎn bàn · shyen-dzigh lyahng dyen bahn', means: 'It is half past two' } },
      { speak: { text: '明天上午九点', say: 'míngtiān shàngwǔ jiǔ diǎn · meeng-tyen shahng-woo jyoh dyen', means: 'tomorrow at nine in the morning' } },
      { speak: { text: '二〇二六年十二月四号', say: 'èr líng èr liù nián shí’èr yuè sì hào', means: 'December 4, 2026' } },
      { translate: { ask: 'Type in pinyin: It is half past two.', accept: ['Xiànzài liǎng diǎn bàn.', 'xianzai liang dian ban', 'xiànzài liǎng diǎn bàn', 'liǎng diǎn bàn', 'liang dian ban', '现在两点半'], hint: 'liang, not er' } },
      { translate: { ask: 'Type in pinyin: I get up at seven in the morning.', accept: ['Wǒ zǎoshang qī diǎn qǐchuáng.', 'wo zaoshang qi dian qichuang', 'wǒ zǎoshang qī diǎn qǐchuáng', 'wo zaoshang qi dian qi chuang', '我早上七点起床'], hint: 'time before the verb' } },
      { listen: { text: '现在十点零五分。', ask: 'What time is it?', replies: ['10:50', '10:05', '10:15'], right: 1, why: 'Shí diǎn líng wǔ fēn: ten, then the 零 for the zero, then five minutes: 10:05.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write your day in six lines: a time in Chinese, then what you do. Use 早上, 中午, 晚上 and the order time then verb.', example: '早上七点起床。中午十二点吃饭。晚上十点睡觉。' } },
      { say: 'Six lines is a day. Unit three will use all this at work: forms, signs and schedules. Good practice today.' },
      { say: 'Keep your six lines. In Unit four you will turn your family sentences and this day into a real page that is yours to keep and show.' },
    ],
    recap: [
      '刻 is a quarter hour: 三点一刻 is 3:15, 三点三刻 3:45. Say 两点, never 二点.',
      'A single-digit minute takes 零 in the careful form: 十点零五分.',
      'The part of the day comes before the clock: 下午三点. The date goes year, month, day, weekday.',
      'Time words come before the verb: 我晚上七点吃饭.',
    ],
    words: [
      { term: '刻 (kè)', means: 'quarter of an hour', say: 'kuh (falling)' },
      { term: '零 (líng)', means: 'zero', say: 'leeng (rising)' },
      { term: '早上 (zǎoshang)', means: 'early morning', say: 'dzow-shahng' },
      { term: '上午 (shàngwǔ)', means: 'morning (until noon)', say: 'shahng-woo' },
      { term: '中午 (zhōngwǔ)', means: 'noon', say: 'jong-woo' },
      { term: '下午 (xiàwǔ)', means: 'afternoon', say: 'shyah-woo' },
      { term: '晚上 (wǎnshang)', means: 'evening, night', say: 'wahn-shahng' },
      { term: '星期天 (xīngqītiān)', means: 'Sunday (speech; 星期日 on signs)', say: 'sheeng-chee-tyen' },
    ],
    homework: {
      deed: 'Write tomorrow’s schedule in Chinese, with times and a date',
      how: '1. Write tomorrow’s date in Chinese: the year digit by digit, the month, the day and the weekday.\n2. Write six things you will do tomorrow, each as time then verb, for example 早上七点起床.\n3. Include one time with 刻 or 半, and one with 零.\n4. Read the whole schedule aloud once and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chin102-9',
    title: 'On the job: the sign-up form at the front desk',
    minutes: 12,
    goals: [
      'Read the common fields of a Chinese sign-up form',
      'Write names, ages, dates and addresses in Chinese order',
      'Hand a finished form over with a short note',
    ],
    steps: [
      {
        say: 'Unit three is how people use this at work. Today’s case: you volunteer at a front desk, and a Chinese-speaking visitor must fill in a sign-up form.',
        board: {
          title: 'The case: the sign-up desk',
          lines: [
            'A community center runs a Saturday class',
            'A visitor needs to sign up',
            'The form has Chinese field names',
            'You help, then hand the forms to the organizer',
          ],
        },
      },
      {
        say: 'Forms look alike everywhere. Learn seven field names and you can read almost any sign-up sheet. Most are two characters, made of parts you know.',
        board: {
          title: 'The fields of a form',
          lines: [
            '姓名 xìngmíng  name',
            '性别 xìngbié  sex: 男 nán male · 女 nǚ female',
            '年龄 niánlíng  age · 日期 rìqī  date',
            '电话 diànhuà  phone · 地址 dìzhǐ  address',
            '签名 qiānmíng  signature',
          ],
        },
      },
      { say: 'Names go family name first. 王小明 is Wáng Xiǎomíng: Wáng is the family name, Xiǎomíng is the given name. Never flip it, or the visitor’s name is wrong.' },
      { say: 'With an English line too, the order is easy to mix up. If unsure, ask: “Which is your family name?” Asking is polite. Guessing is not.' },
      {
        say: 'Addresses and dates run from big to small. That is the reverse of an English address, where the number comes first.',
        board: {
          title: 'Big to small',
          lines: [
            'Date: 2026年12月4日 (year, month, day)',
            'Address: country, city, street, number',
            '中国 上海市 中山路 12号',
            'Zhōngguó Shànghǎi shì Zhōngshān lù shí’èr hào',
          ],
        },
      },
      { say: 'Use 请填表 as your first words. It is polite and short. Then wait. Most people fill a form faster than you can explain it.' },
      { say: 'Watch dates. 4/12/2026 means April 12 in the U.S. and 4 December in much of the world. A Chinese form avoids it: the year first, then month, then day.' },
      { phrase: { text: '请填表。', say: 'Qǐng tiánbiǎo · cheeng tyen-byow', means: 'Please fill in the form' } },
      { phrase: { text: '你叫什么名字？', say: 'Nǐ jiào shénme míngzi? · nee jyow shun-muh meeng-dz', means: 'What is your name?' } },
      { phrase: { text: '你多大？', say: 'Nǐ duō dà? · nee dwoh dah', means: 'How old are you? (to an adult)' } },
      { phrase: { text: '性别：男', say: 'xìngbié: nán · sheeng-byeh nahn', means: 'Sex: male' } },
      { say: 'The signature, 签名, is the one field only the visitor may fill. You may help with every other line, but never sign for someone.' },
      {
        say: 'A word on care. A form holds personal details. Keep forms in one folder, never leave them on the counter, and never read a phone number aloud.',
        board: {
          title: 'Handling personal details',
          lines: [
            'Ask before you photograph a form',
            'Keep forms in one place, face down',
            'Share them only with the organizer',
            'Never read a phone number aloud to the room',
          ],
        },
      },
      {
        lab: {
          title: 'Filling in a form at the desk',
          at: 1,
          intro: 'Xiaoyu has set a blank form on the brush desk. She plays the visitor, and you help her. Read each field and say what goes there.',
          steps: [
            {
              do: 'Point to the field 年龄',
              ask: 'What does the visitor write here?',
              replies: ['Her age', 'Her address', 'Her phone number'],
              right: 0,
              why: '年龄 niánlíng is age. 年 is year, and 龄 means years of life.',
            },
            {
              do: 'Xiaoyu writes 王小明 for her name',
              ask: 'Which part of 王小明 is the family name?',
              replies: ['王', '小', '明'],
              right: 0,
              why: 'The family name comes first: 王 Wáng. Xiǎomíng is the given name.',
            },
            {
              do: 'She writes her address: 中国 上海市 中山路 12号',
              ask: 'Which part is the largest place?',
              replies: ['12号', '中山路', '中国'],
              right: 2,
              why: 'Addresses run from big to small: country, city, street, number. 中国 is the country.',
            },
            { do: 'Ask: “请写日期。”', see: 'Xiaoyu writes 2026年12月4日 and puts her finger on each part: year, month, day. “看，没有问题。” See, no problem. The order never changes, so it is easy to check.' },
          ],
          record: 'Write the headings 姓名, 年龄 and 日期 at the top of a page, and fill them in with your own practice answers.',
          after: 'A form is only a list of questions in a fixed order. Once you know the fields, you can help anyone.',
        },
      },
      {
        solve: {
          title: 'Read the date',
          prompt: 'A form says 2026年3月12日. Type the date in U.S. style, month then day, like 5/20.',
          answer: '3/12',
          accept: ['3/12/2026', '03/12', '3-12', 'March 12', 'march 12'],
          hints: ['年 is year, 月 is month, 日 is day.', 'The number before 月 is the month.'],
          solution: '3月 is March, and 12日 is the 12th. In U.S. style that is 3/12. The year comes first on the Chinese form, so there is no confusion.',
        },
      },
      {
        check: {
          ask: 'On a form, which field asks for your age?',
          replies: ['姓名', '电话', '日期', '年龄'],
          right: 3,
          why: '年龄 niánlíng is age. 姓名 is name, 电话 phone and 日期 date.',
        },
      },
      {
        check: {
          ask: 'The name is 李明. Which is the family name?',
          replies: ['李', '明', 'Both', 'Neither'],
          right: 0,
          why: 'Family name first: 李 Lǐ. The given name 明 Míng comes second, the reverse of English.',
        },
      },
      {
        check: {
          ask: 'You have to write an address in Chinese order. Which comes first?',
          replies: ['The street number', 'The street', 'The country or city', 'The postcode only'],
          right: 2,
          why: 'Big to small: country, city, street, number. It is the reverse of an English address.',
        },
      },
      { speak: { text: '请填表。', say: 'Qǐng tiánbiǎo · cheeng tyen-byow', means: 'Please fill in the form' } },
      { speak: { text: '你叫什么名字？', say: 'Nǐ jiào shénme míngzi? · nee jyow shun-muh meeng-dz', means: 'What is your name?' } },
      { speak: { text: '你多大？', say: 'Nǐ duō dà? · nee dwoh dah', means: 'How old are you?' } },
      { translate: { ask: 'Type the English meaning of 姓名.', accept: ['name', 'full name', 'the name', 'your name'], hint: 'The first field of a form' } },
      { translate: { ask: 'Type the English meaning of 年龄.', accept: ['age', 'the age', 'your age'], hint: 'How old' } },
      { listen: { text: '请写姓名。', ask: 'What did the desk clerk ask?', replies: ['Please write your name', 'Please write your phone number', 'Please sign here'], right: 0, why: 'Qǐng xiě xìngmíng. 姓名 is the name field; a phone number would be diànhuà.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write down the seven field names with a meaning each, then a handoff note to the organizer in English: how many forms, anything missing.', example: 'Three forms today. One has no phone number: I will ask on Saturday.' } },
      { say: 'A form is finished when someone else can read it. Check for a missing field before the visitor leaves, not after, when she cannot be found.' },
      { say: 'Your handoff is as important as the form. “Three forms, one missing a phone number” is a note any organizer is glad to get.' },
      { say: 'That is the whole job: read the fields, write them in the right order, take care of the details, and say plainly what is done and what is not.' },
    ],
    recap: [
      'Form fields: 姓名 name, 性别 sex, 年龄 age, 日期 date, 电话 phone, 地址 address, 签名 signature.',
      'Chinese order is family name first, and big to small for dates and addresses.',
      'Personal details need care: ask first, keep forms together, share only with the organizer.',
      'Hand the forms over with a short note: how many, and what is missing.',
    ],
    words: [
      { term: '姓名 (xìngmíng)', means: 'name (on a form)', say: 'sheeng-meeng' },
      { term: '性别 (xìngbié)', means: 'sex, gender (on a form)', say: 'sheeng-byeh' },
      { term: '男 (nán)', means: 'male', say: 'nahn (rising)' },
      { term: '年龄 (niánlíng)', means: 'age', say: 'nyen-leeng' },
      { term: '日期 (rìqī)', means: 'date', say: 'rr-chee' },
      { term: '电话 (diànhuà)', means: 'telephone', say: 'dyen-hwah' },
      { term: '地址 (dìzhǐ)', means: 'address', say: 'dee-jrr' },
      { term: '签名 (qiānmíng)', means: 'signature; to sign', say: 'chyen-meeng' },
    ],
    homework: {
      deed: 'Make and fill in a one-card practice sign-up form in Chinese',
      how: '1. On a sheet of paper or an index card, write the headings 姓名, 年龄, 日期, 电话 and 地址.\n2. Fill it in with practice answers: your first name (or a made-up one), your age and tomorrow’s date in Chinese order. Use an invented phone number and a made-up address, never your real ones.\n3. Add one line in English that you would say to hand it over.\n4. Take a photo of the card and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chin102-10',
    title: 'On the job: writing your first message to a language partner',
    minutes: 13,
    goals: [
      'Write a five-sentence introduction in Chinese',
      'Type Chinese on a phone with a pinyin keyboard',
      'Keep your private details out of a first message',
    ],
    steps: [
      {
        say: 'Today’s case is a message. You have joined a language exchange and been matched with a partner in China. You write first, in Chinese.',
        board: {
          title: 'The case: your first message',
          lines: [
            'A language-exchange partner in China',
            'You write first, in Chinese',
            'Five short sentences are plenty',
            'Plain, friendly, and no private details',
          ],
        },
      },
      {
        say: 'A good first message has a shape. You greet, say who you are, give a little about yourself and your family, say what you are learning, and thank them.',
        board: {
          title: 'A first message, in five parts',
          lines: [
            '1. 你好！  Hello',
            '2. 我叫 … , 我二十岁。  Name, age',
            '3. 我是学生。我家有四口人。  Who you are',
            '4. 我学中文。  What you are learning',
            '5. 谢谢！  Thanks',
          ],
        },
      },
      { say: 'Everything on that board, you can write now. The new words are 中文, Chinese the language, and 朋友, friend: 朋 is two moons side by side.' },
      { phrase: { text: '我学中文。', say: 'Wǒ xué Zhōngwén · wuh shweh jong-wun', means: 'I study Chinese' } },
      { phrase: { text: '我是学生。', say: 'Wǒ shì xuésheng · wuh shrr shweh-shung', means: 'I am a student' } },
      { phrase: { text: '我家有四口人。', say: 'Wǒ jiā yǒu sì kǒu rén · wuh jyah yoh suh koh run', means: 'There are four people in my family' } },
      { phrase: { text: '我们是朋友。', say: 'Wǒmen shì péngyou · wuh-men shrr pung-yoh', means: 'We are friends' } },
      {
        say: 'Now typing. Most people write Chinese on a phone with a pinyin keyboard. You type the sounds in letters, and the phone offers characters to pick.',
        board: {
          title: 'Typing Chinese on a phone',
          lines: [
            'Add a Chinese (Pinyin) keyboard in your settings',
            'Type the sounds: “zhongwen”',
            'Pick the right characters from the list',
            'Tones are usually not typed',
            'Check the characters, not just the sound',
          ],
        },
      },
      { say: 'The list is a trap. “shi” can be 是, 十, 时 and many more. Choose by meaning, and read the whole sentence back before you send.' },
      { say: 'Two kinds of characters exist. This class uses simplified, as in mainland China. Taiwan and Hong Kong use traditional. Ask which your partner uses.' },
      {
        say: 'Safety. A first message goes to a stranger. Give a first name only: no address, no phone, no school or workplace. Meet in public, and tell someone.',
        board: {
          title: 'Keep these out of a first message',
          lines: [
            'Your home address or phone number',
            'Your school or workplace name',
            'Photos of documents or tickets',
            'Money talk of any kind',
          ],
        },
      },
      { say: 'A real partner never needs those details. A kind partner will ask you about your day, your family and your hobbies, and so can you.' },
      { say: 'Simple Chinese is fine. A partner who is learning English knows that you are a beginner too, and a plain sentence is a kind one.' },
      { say: 'Keep it short. Five clear sentences get a friendlier answer than a page of mistakes. Your partner would rather write back than correct you.' },
      {
        code: {
          title: 'Write your first message in pinyin',
          kind: 'write',
          prompt: 'Write your first message to a language partner in pinyin: a greeting, your name, your age, your family and that you study Chinese. Four to eight sentences.',
          starter: 'Nǐ hǎo! Wǒ jiào ____.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'A greeting: nǐ hǎo', uses: '(nǐ|ni) ?(hǎo|hao)', flags: 'i' },
            { name: 'Your name with jiào', uses: '(jiào|jiao) [A-Za-zǎ-ǚ]{2,}', flags: 'i' },
            { name: 'Your age with suì', uses: '(suì|sui)', flags: 'i' },
            { name: 'Family: jiā … yǒu', uses: '(jiā|jia(?![a-z])).*(yǒu|you)', flags: 'i' },
            { name: 'You study Chinese: xué zhōngwén', uses: '(xué|xue) ?(zhōngwén|zhongwen)', flags: 'i' },
          ],
          hints: ['Start: Nǐ hǎo! Wǒ jiào + your name.', 'Add Wǒ èrshí suì for age, then Wǒ jiā yǒu … kǒu rén.'],
          solution: 'Nǐ hǎo! Wǒ jiào Sam. Wǒ èrshí suì, shì xuésheng. Wǒ jiā yǒu sì kǒu rén. Wǒ xué zhōngwén. Xièxie!',
          review: 'The professor looks for the order greeting, name, age, family and study, with time words before verbs and 个 or 两 where needed.',
          after: 'That is a real message. Typed in characters on your phone, it is ready to send.',
        },
      },
      {
        check: {
          ask: 'You type “shi” on a pinyin keyboard and the phone offers many characters. What do you do?',
          replies: ['Pick the first one every time', 'Pick by meaning, then read the sentence back', 'Type the tone number instead', 'Send it and see'],
          right: 1,
          why: 'One sound has many characters. Choosing by meaning and rereading the sentence catches the wrong ones.',
        },
      },
      {
        check: {
          ask: 'Which is safe to put in a first message to a stranger?',
          replies: ['Your home address', 'Your first name and your age', 'Your phone number', 'A photo of your ID'],
          right: 1,
          why: 'A first name and a little about you is plenty. Never send an address, a phone number or documents to someone new.',
        },
      },
      { speak: { text: '你好！我叫小明。', say: 'Nǐ hǎo! Wǒ jiào Xiǎomíng · nee how! wuh jyow shyow-meeng', means: 'Hello! I am called Xiaoming' } },
      { speak: { text: '我学中文。', say: 'Wǒ xué Zhōngwén · wuh shweh jong-wun', means: 'I study Chinese' } },
      { speak: { text: '谢谢！', say: 'Xièxie! · shyeh-shyeh', means: 'Thank you!' } },
      { translate: { ask: 'Type in pinyin: I study Chinese.', accept: ['Wǒ xué Zhōngwén.', 'wo xue zhongwen', 'wǒ xué zhōngwén', 'wo xue zhong wen', '我学中文'], hint: 'wo + xue + zhongwen' } },
      { translate: { ask: 'Type the English meaning of 朋友.', accept: ['friend', 'a friend', 'friends', 'the friend'], hint: 'Two moons side by side' } },
      { listen: { text: '你好！我是学生。', ask: 'What did she tell you about herself?', replies: ['She is a student', 'She is a teacher', 'She studies Chinese'], right: 0, why: 'Wǒ shì xuésheng: I am a student. Xué zhōngwén would be studying Chinese.' } },
      { pause: PAUSE },
      { explain: { ask: 'Describe the five parts of a good first message and one thing to keep out of it.', look: ['greeting', 'name', 'family', 'study', 'thanks', 'address', 'private'], model: 'Greet, give your name and age, say a little about your family, say you study Chinese and say thanks. Keep out your address, phone number, school or workplace and any money talk.' } },
      { say: 'Write it once on paper before you type it. Unit four will turn your sentences into a page that is yours to keep.' },
      { say: 'One last habit. Before you press send, read it aloud. Your ear catches a missing 个 or a wrong time word that your eye skips.' },
    ],
    recap: [
      'A first message: greeting, name and age, who you are and your family, what you study, thanks.',
      'Type with a pinyin keyboard, choose characters by meaning and read the sentence back.',
      'Simplified characters are used in mainland China, traditional in Taiwan and Hong Kong: ask.',
      'Keep private details out of a first message: address, phone, school or workplace, ID, money.',
    ],
    words: [
      { term: '中文 (Zhōngwén)', means: 'Chinese (the language)', say: 'jong-wun' },
      { term: '朋友 (péngyou)', means: 'friend', say: 'pung-yoh' },
      { term: '是 (shì)', means: 'to be (am, is, are)', say: 'shrr (falling)' },
      { term: '我们 (wǒmen)', means: 'we, us', say: 'wuh-men' },
      { term: '叫 (jiào)', means: 'to be called', say: 'jyow (falling)' },
      { term: '谢谢 (xièxie)', means: 'thank you', say: 'shyeh-shyeh' },
      { term: '请 (qǐng)', means: 'please', say: 'cheeng (low)' },
      { term: '学习 (xuéxí)', means: 'to study, to learn', say: 'shweh-shee' },
    ],
    homework: {
      deed: 'Write a five-sentence introduction in Chinese and share it safely',
      how: '1. Write your introduction on paper: greeting, name (first name only), age, one fact about your family, that you study Chinese, and thanks.\n2. Type it on a phone with a Chinese (Pinyin) keyboard and read it back for wrong characters.\n3. Send it to a friend, a classmate or your teacher, or save it as a note. Share it with a stranger only through an app made for language exchange, and only with your first name.\n4. Keep a screenshot of the finished message.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chin102-11',
    title: 'On the job: opening hours, schedules and time zones',
    minutes: 12,
    goals: [
      'Read a sign of opening hours and a weekly timetable',
      'Book a time in a short message',
      'Work out a time across time zones without errors',
    ],
    steps: [
      {
        say: 'Today’s case: you work at a school office. A visitor from China asks when you are open, and wants to book a call with a teacher at home.',
        board: {
          title: 'The case: hours and a booking',
          lines: [
            'A sign of opening hours on the door',
            'A visitor who wants a time that suits them',
            'A call across the world, so time zones',
            'A short confirming message at the end',
          ],
        },
      },
      {
        say: 'Look at a real sign. Chinese opening hours use words you already know, plus 至, zhì, “to” or “until”, and 休息, “rest”, for a closed day.',
        board: {
          title: '营业时间 yíngyè shíjiān  Hours',
          lines: [
            '星期一至星期五  上午九点至下午五点半',
            '星期六  上午十点至下午三点',
            '星期日  休息',
            'Open 9:00 to 5:30, Mon–Fri · 10:00–3:00 Sat · Sun closed',
          ],
        },
      },
      { say: 'A timetable is a grid: days across, times down. Read the day first, then the time, and put your finger on the box. It is slow once and quick forever.' },
      { say: '营业时间 means business hours. 休息 on a door means closed for the day, and the same word is also what you do on a break: to rest.' },
      { say: 'Hours change on holidays. If a sign looks odd, ask 今天开门吗? (Are you open today?) Or check the shop’s page. Never turn up on the strength of a guess.' },
      { say: 'Timetables use the clock in two styles: 上午九点, or 09:00 in numbers. Read both. A written 17:30 is just 下午五点半, half past five in the afternoon.' },
      { phrase: { text: '星期一至星期五', say: 'xīngqī yī zhì xīngqī wǔ · sheeng-chee ee jrr sheeng-chee woo', means: 'Monday to Friday' } },
      { phrase: { text: '上午九点至下午五点半', say: 'shàngwǔ jiǔ diǎn zhì xiàwǔ wǔ diǎn bàn', means: '9 AM to 5:30 PM' } },
      { phrase: { text: '星期日休息。', say: 'Xīngqīrì xiūxi · sheeng-chee-rr shyoh-shee', means: 'Closed on Sunday' } },
      { phrase: { text: '几点开始？', say: 'Jǐ diǎn kāishǐ? · jee dyen kigh-shrr', means: 'What time does it start?' } },
      {
        say: 'Booking a time in Chinese is short. Name the day, the time, and ask 好吗, “is that OK?” Then the partner answers 好 or suggests another time.',
        board: {
          title: 'A short booking message',
          lines: [
            '星期五上午九点，好吗？',
            'Friday at 9 in the morning, OK?',
            '好，没问题。  OK, no problem.',
            '九点开始，十点结束。  Start 9, end 10.',
          ],
        },
      },
      {
        say: 'Noon and midnight are mixed up as 12 PM and 12 AM. In Chinese say 中午十二点, noon, or 晚上十二点, midnight, so nobody misreads it.',
        board: {
          title: 'Which twelve?',
          lines: [
            '中午十二点  noon, 12:00',
            '晚上十二点  midnight, 24:00',
            'Say the part of the day: no “12 AM” guessing',
            'Check the date for a night call',
          ],
        },
      },
      {
        say: 'Time zones. All of mainland China keeps one time, UTC+8, all year, with no daylight saving. That makes it easy, once you know your own.',
        board: {
          title: 'Time zones in practice',
          lines: [
            'China: UTC+8, the same all year',
            'U.S. East coast in winter: UTC−5 (13 hours behind)',
            'Summer (daylight time): UTC−4 (12 hours behind)',
            'Use a converter, or add a second clock in your calendar',
            'Check the date too: it may be tomorrow there',
          ],
        },
      },
      { say: 'Do not convert in your head at first. Use a converter site, or add a second time zone to your calendar app. Then put the date in your message.' },
      {
        solve: {
          title: 'How long is the office open?',
          prompt: 'The sign says 上午九点至下午五点半. How many hours is the office open each weekday?',
          answer: 8.5,
          unit: 'hours',
          hints: ['下午五点半 is 5:30 PM, or 17:30.', 'Subtract 9:00 from 17:30.'],
          solution: 'From 9:00 to 17:30 is 8 hours and 30 minutes, which is 8.5 hours.',
        },
      },
      {
        solve: {
          title: 'The call across time zones',
          prompt: 'It is 9 PM in New York in December, UTC−5. China is UTC+8. What hour is it in China, in 24-hour time? (It is already the next day.)',
          answer: 10,
          accept: ['10:00', '10', '10 am', '10am'],
          unit: 'o’clock',
          hints: ['China is 13 hours ahead of UTC−5.', '9 PM is 21:00. 21 + 13 = 34, then take away 24.'],
          solution: 'China is 8 − (−5) = 13 hours ahead. 21:00 + 13 hours is 34:00, which is 10:00 the next morning, or 上午十点.',
          after: 'Good. In the message you would also give the date, so nobody turns up a day early.',
        },
      },
      {
        check: {
          ask: 'A shop door says 星期日休息. What does it mean?',
          replies: ['Open on Sunday', 'Closed on Sunday', 'Open only on Sunday', 'Open 24 hours'],
          right: 1,
          why: '休息 means rest. Hung on a door, it means closed that day. 星期日 is Sunday.',
        },
      },
      {
        check: {
          ask: 'A sign says 上午九点至下午五点. What does 至 mean here?',
          replies: ['And', 'To, or until', 'Before', 'Because'],
          right: 1,
          why: '至 zhì is “to” or “until”: from 9 AM to 5 PM. In speech people say 到 dào, which you will meet in CHIN 104.',
        },
      },
      {
        check: {
          ask: 'How do you say “midnight” so it cannot be misread?',
          replies: ['十二点', '晚上十二点', '中午十二点', '上午十二点'],
          right: 1,
          why: 'Put the part of the day before it: 晚上十二点 is midnight, 中午十二点 is noon.',
        },
      },
      { speak: { text: '星期五上午九点，好吗？', say: 'Xīngqī wǔ shàngwǔ jiǔ diǎn, hǎo ma? · sheeng-chee woo shahng-woo jyoh dyen how mah', means: 'Friday at 9 AM, OK?' } },
      { speak: { text: '九点开始，十点结束。', say: 'Jiǔ diǎn kāishǐ, shí diǎn jiéshù · jyoh dyen kigh-shrr, shrr dyen jyeh-shoo', means: 'Starts at 9, ends at 10' } },
      { speak: { text: '星期日休息。', say: 'Xīngqīrì xiūxi · sheeng-chee-rr shyoh-shee', means: 'Closed on Sunday' } },
      { translate: { ask: 'Type the English meaning of 营业时间.', accept: ['business hours', 'opening hours', 'hours', 'open hours', 'hours of business'], hint: 'Seen on a shop door' } },
      { translate: { ask: 'Type in pinyin: Closed on Sunday.', accept: ['Xīngqīrì xiūxi.', 'xingqiri xiuxi', 'xīngqīrì xiūxi', 'xingqitian xiuxi', 'xīngqītiān xiūxi', '星期日休息', '星期天休息'], hint: 'xingqi + ri + xiuxi' } },
      { listen: { text: '星期五上午十点，好吗？', ask: 'Which time was she suggesting?', replies: ['Friday at 10 AM', 'Friday at 10 PM', 'Saturday at 10 AM'], right: 0, why: 'Xīngqī wǔ shàngwǔ shí diǎn: Friday at ten in the morning. 下午 would make it the afternoon.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write a short message in Chinese to book a time with someone: the day, the time and 好吗？ Then the same in English.', example: '星期五上午九点，好吗？ Friday at nine, OK?' } },
      { say: 'The message is short because the order is fixed: day, then time, then the question. That shortness makes it easy to check.' },
      { say: 'Confirm in writing. A booking is not made until both of you have said the same day and time. Send it back once: “So, Friday at nine, yes?”' },
    ],
    recap: [
      'Opening hours: 营业时间, 星期一至星期五, and 休息 for a closed day.',
      'Booking: the day, the time and 好吗？ Say 中午十二点 or 晚上十二点 for noon and midnight.',
      'China keeps UTC+8 all year with no daylight saving; use a converter and check the date.',
      'Read timetables in both styles: 上午九点 and 09:00.',
    ],
    words: [
      { term: '营业时间 (yíngyè shíjiān)', means: 'business hours', say: 'eeng-yeh shrr-jyen' },
      { term: '时间 (shíjiān)', means: 'time', say: 'shrr-jyen' },
      { term: '至 (zhì)', means: 'to, until (written)', say: 'jrr (falling)' },
      { term: '休息 (xiūxi)', means: 'to rest; closed (on a door)', say: 'shyoh-shee' },
      { term: '星期六 (xīngqīliù)', means: 'Saturday', say: 'sheeng-chee-lyoh' },
      { term: '星期日 (xīngqīrì)', means: 'Sunday (as on signs)', say: 'sheeng-chee-rr' },
      { term: '开始 (kāishǐ)', means: 'to start', say: 'kigh-shrr' },
      { term: '结束 (jiéshù)', means: 'to end', say: 'jyeh-shoo' },
    ],
    homework: {
      deed: 'Plan a call with a partner across time zones and write the message',
      how: '1. Pick a real or imagined partner in Beijing (UTC+8) and a time in your own day that would suit you both.\n2. Use a free time-zone converter, or add a second time zone in your calendar app, to find the time and the date in Beijing.\n3. Write the booking message in Chinese with the day and time, and 好吗？\n4. Add the same time in numbers (like 09:00) and keep the converter screenshot with your message.',
      link: 'https://www.timeanddate.com/worldclock/converter.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chin102-12',
    title: 'On the job: room numbers, phone numbers and reading back',
    minutes: 13,
    goals: [
      'Read digits aloud the way Mandarin speakers do, with 一 as yāo',
      'Confirm a number by reading it back',
      'Write a short handoff note at the end of a shift',
    ],
    steps: [
      {
        say: 'Today’s case: you work a small hotel’s front desk. A guest from China asks for room 1206 and gives a phone number. A wrong digit means a wrong room.',
        board: {
          title: 'The case: the hotel desk',
          lines: [
            'A guest asks for a room by number',
            'She leaves a phone number for the morning',
            'A wrong digit is a real problem',
            'At the end of your shift you hand over a note',
          ],
        },
      },
      {
        say: 'Rooms and phones are read digit by digit. Room 1206 is yāo èr líng liù. The digit one is yāo here, not yī. That is the rule for phones and rooms.',
        board: {
          title: 'Digits, one by one',
          lines: [
            '1206 房间  yāo èr líng liù',
            '1 → yāo in numbers read digit by digit',
            '0 → líng · 7 → qī',
            '12楼  shí’èr lóu — the 12th floor, read as a number',
            'Ground floor is 一楼 yī lóu in mainland China',
          ],
        },
      },
      { say: 'First, a quick check of the digits. Say 零 一 二 三 四 五 六 七 八 九 aloud. Zero is líng. You met it at the clock: 十点零五分.' },
      { say: 'Why yāo? On a noisy phone, yī sounds a lot like qī, seven. Yāo cannot be mistaken for it. So desks, hotels and phones all say yāo.' },
      {
        say: 'A mobile number in mainland China has eleven digits and starts with 1. People say it in groups of three, four and four, which is easy to follow.',
        board: {
          title: 'A phone number, in groups',
          lines: [
            'Eleven digits, grouped 3 – 4 – 4',
            '123 4567 8901 (an invented number)',
            'yāo èr sān · sì wǔ liù qī · bā jiǔ líng yāo',
            'Read each group, then pause',
          ],
        },
      },
      { say: 'Not everyone reads rooms digit by digit, but digits are safest when a number must be right. Use them for rooms and phones.' },
      { say: 'Reading back is how professionals prevent mistakes. They repeat the number, and the other person says 对, “correct”, or says it again.' },
      { say: 'And a handoff note is the last step. At the end of a shift, write down what the next person needs to know, in a few plain lines.' },
      { phrase: { text: '房间一二〇六', say: 'fángjiān yāo èr líng liù · fahng-jyen yow are leeng lyoh', means: 'room 1206' } },
      { phrase: { text: '十二楼', say: 'shí’èr lóu · shrr-are loh', means: 'the 12th floor' } },
      { phrase: { text: '请再说一遍。', say: 'Qǐng zài shuō yí biàn · cheeng dzigh shwoh yee byen', means: 'Please say it once more' } },
      { phrase: { text: '对吗？', say: 'Duì ma? · dway mah', means: 'Is that right?' } },
      {
        say: 'Four confusions to catch: 二 and 两, yāo and yī, 四 sì and 十 shí, and 七 qī and 一. Always read back. One sentence can be: “Yāo èr líng liù, 对吗？”',
        board: {
          title: 'Four confusions to catch',
          lines: [
            '二 or 两: two things before 个 take 两',
            '一: yāo for digits, yī for counting',
            '四 sì · 十 shí: curl your tongue for 十',
            '七 qī · 一 yī: the reason for yāo',
            'Read back every number',
          ],
        },
      },
      {
        lab: {
          title: 'The front desk',
          at: 0,
          intro: 'Come to the demonstration table. There is a key rack and a guest card. We will read a number, check it, and write the handoff.',
          steps: [
            {
              do: 'The card says room 806. Find its floor',
              ask: 'On which floor is room 806?',
              replies: ['The 8th floor', 'The 6th floor', 'The 80th floor'],
              right: 0,
              why: 'The first digits give the floor: room 806 is on 八楼, the 8th floor. In mainland China the ground floor is 一楼.',
            },
            {
              do: 'Read the guest’s phone number aloud: 1 3 5 …',
              ask: 'How do you say the first digit 1?',
              replies: ['yī', 'yāo', 'liǎng'],
              right: 1,
              why: 'In phone and room numbers the digit one is yāo. Yī sounds like qī, seven, on a noisy line.',
            },
            {
              do: 'Read back the number, then ask the guest: “对吗？”',
              ask: 'The guest says “对。” What does this mean?',
              replies: ['It is correct', 'Please repeat it', 'It is wrong'],
              right: 0,
              why: '对 duì means correct. If a digit were wrong she would say 不对 or give the number again.',
            },
            { do: 'Write the handoff note', see: 'You write: “Room 1206, guest from China, arrives 14:00, wants a call at 08:00. Phone number confirmed by reading back.” The next shift knows what to do.' },
          ],
          record: 'Write a number of your own, say it aloud in Chinese digit by digit, and read it back.',
          after: 'Reading back takes ten seconds. It prevents the mistakes that cost a whole evening.',
        },
      },
      {
        solve: {
          title: 'Which floor?',
          prompt: 'The guest is in room 1206 in a building where the first one or two digits give the floor. On which floor is room 1206? Type the number.',
          answer: 12,
          accept: ['12th', 'twelfth', 'twelve', '十二'],
          unit: 'floor',
          hints: ['The last two digits are the room on the floor.', 'Take away 06.'],
          solution: 'The last two digits, 06, are the room on the floor, so 12 is the floor: 十二楼. This pattern is common but not universal, so check the building.',
        },
      },
      {
        solve: {
          title: 'The count for the shift',
          prompt: '昨天有十二个客人，今天有十五个客人。How many guests in all over the two days?',
          answer: 27,
          unit: 'guests',
          hints: ['十二 is 12 and 十五 is 15.', 'Add them.'],
          solution: '十二 is 12 and 十五 is 15. 12 + 15 = 27 guests. 客人 kèrén means a guest.',
        },
      },
      {
        check: {
          ask: 'How should you say the digit 1 in a phone number?',
          replies: ['liǎng', 'shí', 'yī, always', 'yāo'],
          right: 3,
          why: 'Yāo, so it cannot be heard as qī, seven, on a noisy line. Use yī for counting.',
        },
      },
      {
        check: {
          ask: 'A guest says a number too fast. What is the best thing to say?',
          replies: ['Nothing; guess', '请再说一遍。', '再见。', '我没有。'],
          right: 1,
          why: '请再说一遍 means please say it once more. Asking is quicker than fixing a wrong room.',
        },
      },
      {
        check: {
          ask: 'You have read a number back, and the guest says 对。 What next?',
          replies: ['Write it down as confirmed', 'Ask her again', 'Cross it out', 'Change one digit'],
          right: 0,
          why: '对 means correct. Once she has confirmed, you write it down as confirmed and move on.',
        },
      },
      { speak: { text: '房间一二〇六', say: 'fángjiān yāo èr líng liù · fahng-jyen yow are leeng lyoh', means: 'room 1206' } },
      { speak: { text: '请再说一遍。', say: 'Qǐng zài shuō yí biàn · cheeng dzigh shwoh yee byen', means: 'Please say it once more' } },
      { speak: { text: '对吗？', say: 'Duì ma? · dway mah', means: 'Is that right?' } },
      { translate: { ask: 'Type in pinyin: the 12th floor.', accept: ['shí’èr lóu', 'shi er lou', 'shier lou', 'shí èr lóu', 'shi’er lou', '十二楼'], hint: 'shi’er + lou' } },
      { translate: { ask: 'Type the English meaning of 对.', accept: ['correct', 'right', 'yes', 'that is right', 'correct, right', 'right, correct'], hint: 'The opposite of 不对' } },
      { listen: { text: '房间八〇六', ask: 'Which room did you hear?', replies: ['Room 806', 'Room 608', 'Room 86'], right: 0, why: 'Bā líng liù: eight, zero, six: room 806. A read-back would catch 608.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write a handoff note of three lines in English: the room, the guest’s need and one thing confirmed by reading back.', example: 'Room 806, arrives 15:00. She wants a wake-up call at 07:30. Phone number confirmed.' } },
      { say: 'If a guest speaks too fast, do not nod. Smile and ask again. Nobody is annoyed by 请再说一遍, and everybody is by a wrong room.' },
      { say: 'Two habits to take away: read numbers back, and write down what was confirmed. A hotel, a clinic, a shop or an office all run on those two.' },
      { say: 'A handoff note is short and complete. The next person should need no questions, and you have used Chinese numbers to make that happen.' },
    ],
    recap: [
      'Rooms and phones are read digit by digit, with 1 as yāo and 0 as líng.',
      'Floors are read as numbers: 十二楼. A mobile number has eleven digits, read in groups of 3, 4 and 4.',
      'Read every number back: 对吗？ and ask 请再说一遍 when you miss one.',
      'End a shift with a short handoff note: what, when, and what was confirmed.',
    ],
    words: [
      { term: '零 (líng)', means: 'zero', say: 'leeng (rising)' },
      { term: '楼 (lóu)', means: 'floor of a building', say: 'loh (rising)' },
      { term: '房间 (fángjiān)', means: 'room', say: 'fahng-jyen' },
      { term: '号码 (hàomǎ)', means: 'number', say: 'how-mah' },
      { term: '电话号码 (diànhuà hàomǎ)', means: 'phone number', say: 'dyen-hwah how-mah' },
      { term: '对 (duì)', means: 'correct, right', say: 'dway (falling)' },
      { term: '请再说一遍 (qǐng zài shuō yí biàn)', means: 'please say it once more', say: 'cheeng dzigh shwoh yee byen' },
      { term: '客人 (kèrén)', means: 'guest', say: 'kuh-run' },
    ],
    homework: {
      deed: 'Say three numbers aloud in Chinese and read each one back',
      how: '1. Choose three numbers: an invented phone number with eleven digits, a room number and a floor.\n2. Write each in characters and in pinyin, with 1 as yāo in the phone number and the room number.\n3. Say each aloud digit by digit, record yourself on your phone, then play it back and check against your writing.\n4. Write a three-line handoff note in English using the three numbers, and keep the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chin102-13',
    title: 'Your project, step one: plan “My Day” in Chinese',
    minutes: 12,
    goals: [
      'Describe the one-page project and its four steps',
      'Plan five sentences about yourself and six lines about your day',
      'Write what good work will look like before you begin',
    ],
    steps: [
      {
        say: 'Unit four is one project in four lessons. It is yours to keep. This lesson we plan it. In the next three you do it, check it and finish it.',
        board: {
          title: 'The project: 我的一天 (My Day)',
          lines: [
            'One page, written by hand in Chinese',
            'Five sentences about you and your family',
            'Six lines: your day, each with a time',
            'Pinyin above, and a 60-second recording',
          ],
        },
      },
      { say: 'Why this project? It uses all of this class: strokes, parts, family, numbers and time. At the end you can show a real page to a real person.' },
      {
        say: 'Four sittings, four homeworks. The homework of each lesson is that step of the project, done in real life. Together they take about two hours.',
        board: {
          title: 'The four steps',
          lines: [
            '13  Plan: choose your sentences and your day',
            '14  Do: write the first draft by hand',
            '15  Check: fix it and get a second pair of eyes',
            '16  Finish and show it, and say what you learned',
          ],
        },
      },
      {
        say: 'The five sentences. Use frames you know and fill in your own facts: 我叫, then your age with 岁, then 我是, 我家有, and 我学中文.',
        board: {
          title: 'Five sentences: the frames',
          lines: [
            '1. 我叫 ______。  I am called …',
            '2. 我 ____ 岁，是 ______。  I am … years old; I am a …',
            '3. 我家有 ____ 口人。  My family has … people',
            '4. 我有 / 我没有 ______。  I have / I have no …',
            '5. 我学中文。  I study Chinese',
          ],
        },
      },
      { say: 'Keep each sentence true. The page is about you, and it is easier to remember what is real. Use your real age and real family, and a first name only.' },
      {
        say: 'The six lines. Each is a time, then a verb. Choose six things you really do. Use a verb from this class, or look one up.',
        board: {
          title: 'Six lines: my day',
          lines: [
            '早上七点  起床 qǐchuáng',
            '上午八点  去学校 qù xuéxiào',
            '中午十二点  吃饭 chī fàn',
            '下午三点半  学习 xuéxí (study)',
            '晚上十点半  睡觉 shuìjiào',
          ],
        },
      },
      { say: 'That sample has five lines. Add a sixth, such as 晚上八点说中文, speak Chinese at eight. Keep every time true. Real beats pretty.' },
      { say: 'A rule for the page: stay inside what you can check. Look up any new word first. A short true page beats a long guess.' },
      {
        say: 'Before you start, say what good looks like. Write the checks down now and use them in lesson fifteen. A list finds more mistakes.',
        board: {
          title: 'What good looks like',
          lines: [
            'Strokes in the right order, boxes closed',
            'Squares even, characters the same size',
            'Tone marks on every pinyin syllable',
            '两 before 个, 没有 for “no”, 也 before the verb',
            'Time before the verb, and the date big to small',
          ],
        },
      },
      { phrase: { text: '我叫小明。', say: 'Wǒ jiào Xiǎomíng · wuh jyow shyow-meeng', means: 'I am called Xiaoming' } },
      { phrase: { text: '我家有四口人。', say: 'Wǒ jiā yǒu sì kǒu rén · wuh jyah yoh suh koh run', means: 'There are four people in my family' } },
      { phrase: { text: '我早上七点起床。', say: 'Wǒ zǎoshang qī diǎn qǐchuáng', means: 'I get up at seven in the morning' } },
      { phrase: { text: '我晚上十点半睡觉。', say: 'Wǒ wǎnshang shí diǎn bàn shuìjiào', means: 'I go to sleep at half past ten' } },
      { say: 'You do not need more than you have. Everything on the plan is from this class, so the project is also a test: can you do it with only what you know?' },
      {
        say: 'One new character helps the whole page: 的, de, joins “my” to a thing. 我的一天 is “my day”, and 我的家 is “my home”. It is a light syllable.',
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In English, write your plan for the My Day page: what the five sentences will say, what the six lines will be and what you will check at the end. Three to eight sentences.',
          starter: 'My page will have ____.',
          tests: [
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Mentions the five sentences or sentences', uses: '(five|5) sentences|sentences', flags: 'i' },
            { name: 'Mentions the six lines or your day', uses: '(six|6) lines|my day|daily|schedule', flags: 'i' },
            { name: 'Says what you will check', uses: 'check|stroke|tone|mistake', flags: 'i' },
          ],
          hints: ['Say what the five sentences are about: name, age, family, study.', 'Say what times will be on the six lines, and what you will check at the end.'],
          solution: 'My page will have five sentences about me: my name, my age, my family and that I study Chinese. Below them will be six lines about my day, each with a time before the verb, such as 早上七点起床. I will write it by hand in squares and put pinyin above. When it is done I will check my stroke order, tone marks and the words 两, 没有 and 也. Then I will record myself reading it.',
          review: 'The professor looks for a plan that is specific and true to the writer, with a check list.',
          after: 'A plan on paper is a promise to yourself, and half the work.',
        },
      },
      {
        check: {
          ask: 'Why does the project’s plan list what “good” looks like before you start?',
          replies: ['To make the page longer', 'So you can check your work against it later', 'Because the teacher needs it', 'So you never make a mistake'],
          right: 1,
          why: 'A list written first is what you check against in lesson fifteen. People who check against a list find far more of their mistakes.',
        },
      },
      {
        check: {
          ask: 'Which line is in the correct order for the day plan?',
          replies: ['起床早上七点', '早上七点起床', '早上起床七点', '七点早上起床'],
          right: 1,
          why: 'Time first, then the verb: 早上七点起床. Time words never follow the verb.',
        },
      },
      {
        check: {
          ask: 'Which sentence about your family is correct?',
          replies: ['我有二个姐姐。', '我家有口四人。', '我有两个姐姐。', '我有不哥哥。'],
          right: 2,
          why: 'Two things take 两 and need 个: 我有两个姐姐. 没有 is the “no”, not 不有.',
        },
      },
      { speak: { text: '我的一天', say: 'wǒ de yì tiān · wuh duh yee tyen', means: 'My day' } },
      { speak: { text: '我叫小明。', say: 'Wǒ jiào Xiǎomíng · wuh jyow shyow-meeng', means: 'I am called Xiaoming' } },
      { speak: { text: '我学中文。', say: 'Wǒ xué Zhōngwén · wuh shweh jong-wun', means: 'I study Chinese' } },
      { translate: { ask: 'Type in pinyin: My day.', accept: ['Wǒ de yì tiān.', 'wo de yi tian', 'wǒ de yì tiān', 'wo de yitian', '我的一天'], hint: 'wo de + yi tian' } },
      { translate: { ask: 'Type in pinyin: I get up at seven.', accept: ['Wǒ qī diǎn qǐchuáng.', 'wo qi dian qichuang', 'wǒ qī diǎn qǐchuáng', 'wo qi dian qi chuang', '我七点起床'], hint: 'time before the verb' } },
      { listen: { text: '我晚上十点半睡觉。', ask: 'When does she go to sleep?', replies: ['At 10:30 in the evening', 'At 10:15 in the evening', 'At 10:30 in the morning'], right: 0, why: 'Wǎnshang shí diǎn bàn: evening, ten, half. 半 is half past, and 晚上 is the evening.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write the five facts for your five sentences, in English, and the six things you really do in a day, with times.', example: 'Name: Sam. Age: 20. Student. Family: 4. 7:00 wake up, 8:00 go to school …' } },
      { say: 'Your plan is made. Next lesson you put it on paper, character by character, with the stroke order you have practiced.' },
    ],
    recap: [
      'The project: a one-page 我的一天, five sentences about you and six lines about your day, with pinyin and a recording.',
      'Four steps: plan, do, check, finish and show. The homework of each lesson is that step.',
      'Use frames: 我叫, 我…岁, 我家有…口人, 我有 or 我没有, 我学中文. Time comes before the verb.',
      'Write what good looks like first: strokes, squares, tone marks, 两/个, 没有, 也, time order.',
    ],
    words: [
      { term: '计划 (jìhuà)', means: 'a plan; to plan', say: 'jee-hwah' },
      { term: '句子 (jùzi)', means: 'sentence', say: 'jyoo-dz' },
      { term: '一天 (yì tiān)', means: 'a day', say: 'yee tyen' },
      { term: '的 (de)', means: 'of; ’s (links “my” and a thing)', say: 'duh (light)' },
      { term: '自己 (zìjǐ)', means: 'oneself, own', say: 'dzuh-jee' },
      { term: '写 (xiě)', means: 'to write', say: 'shyeh (low)' },
      { term: '页 (yè)', means: 'page', say: 'yeh (falling)' },
      { term: '表 (biǎo)', means: 'table, chart', say: 'byow (low)' },
    ],
    homework: {
      deed: 'Plan your “My Day” page: five sentences and six lines on paper',
      how: '1. Take one sheet of paper. Write the five frames from the board with your own facts: name (first name only), age, what you are, family, and 我学中文.\n2. Below, list six things you really do in a day with a real time each, time first and then the verb.\n3. Write your own list of what good looks like (strokes, tone marks, 两/个, 没有, 也, time order).\n4. Keep this plan: you will write from it in lesson fourteen.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chin102-14',
    title: 'Your project, step two: write the first draft by hand',
    minutes: 13,
    goals: [
      'Write your sentences and your day in even squares',
      'Add pinyin with tone marks above each character',
      'Look up what you do not know instead of guessing',
    ],
    steps: [
      {
        say: 'Today you do the work. You have the plan. Now you write the first draft, by hand. A first draft is allowed to be rough. It only has to exist.',
        board: {
          title: 'Step two: the first draft',
          lines: [
            'Write the five sentences, then the six lines',
            'One character to a square',
            'Pinyin with tone marks above each character',
            'Look up anything you are unsure of',
          ],
        },
      },
      { say: 'Use squared paper or draw a grid. Chinese learners use a 田字格 tiánzìgé: a square cut into four by a cross. The cross keeps parts and strokes even.' },
      {
        say: 'The method: say it aloud, write the pinyin lightly, then the characters in squares, stroke by stroke in order. Say each sentence as you go.',
        board: {
          title: 'One sentence at a time',
          lines: [
            '1. Say it aloud once',
            '2. Pinyin on the line above, tone marks on',
            '3. Characters below, one to a square, strokes in order',
            '4. Read it back aloud, character by character',
          ],
        },
      },
      { say: 'You will tire. Stop after each three sentences and stretch. Tired hands drop dots and close boxes badly. Short rests keep the work clean.' },
      { say: 'Do not write the whole page and then check. Write one sentence, read it, and go on. A mistake caught after one sentence takes ten seconds to fix.' },
      {
        say: 'Tone marks have a rule for where they go. On a if there is one, else on e or o. In iu and ui, on the last letter. Check: hǎo, yǒu, xiū, duì.',
        board: {
          title: 'Where the tone mark goes',
          lines: [
            'a first: hǎo · e or o next: yǒu, shuō',
            'iu and ui: the second letter, xiū, duì',
            'Light syllables: no mark (de, ma)',
            'Tone marks belong on every syllable',
          ],
        },
      },
      { say: 'Neatness matters less than order. Slow, correct strokes become fast and neat. Fast, wrong strokes become a habit that is hard to break.' },
      { say: 'Write in pencil first if you like, then go over it in pen when it is right. A page with erasing on it is a page that was worked on.' },
      { phrase: { text: '草稿', say: 'cǎogǎo · tsow-gow', means: 'draft' } },
      { phrase: { text: '拼音', say: 'pīnyīn · peen-yeen', means: 'pinyin' } },
      { phrase: { text: '我写中文。', say: 'Wǒ xiě Zhōngwén · wuh shyeh jong-wun', means: 'I write Chinese' } },
      { phrase: { text: '再写一次。', say: 'Zài xiě yí cì · dzigh shyeh yee tsuh', means: 'Write it once more' } },
      {
        say: 'Look things up. To say “I go to the library” you do not guess. Type the pinyin, pick the character, and check one more source if it matters.',
        board: {
          title: 'When you need a new word',
          lines: [
            'Look it up in a dictionary app',
            'Check the tone and the characters',
            'Write it in your own word list',
            'Use only words you can check',
          ],
        },
      },
      { say: 'Expect small mistakes: a missing dot, an open box, a wrong tone mark, 二 for 两, a time word after the verb. Do not worry. Lesson fifteen finds them.' },
      {
        lab: {
          title: 'Draft check at the brush desk',
          at: 1,
          intro: 'Xiaoyu has a draft of her own on the desk. She asks you to read it with her, as a reader, and say what you would change.',
          steps: [
            {
              do: 'Read her sentence: 我有两个姐姐。',
              ask: 'Is it written correctly?',
              replies: ['Yes, 两 and 个 are both there', 'No, it should be 二', 'No, 个 is missing'],
              right: 0,
              why: 'Two things take 两 and need a measure word. 我有两个姐姐 is correct.',
            },
            {
              do: 'Read her line: 吃饭中午十二点',
              ask: 'What is wrong with it?',
              replies: ['Nothing', 'The time comes after the verb', 'It should be 两点'],
              right: 1,
              why: 'The time goes before the verb: 中午十二点吃饭. The English “lunch at noon” order does not work here.',
            },
            {
              do: 'Look at her pinyin: wo you liang ge jiejie',
              ask: 'What is missing from this pinyin?',
              replies: ['The tone marks', 'The spaces', 'Nothing'],
              right: 0,
              why: 'Tone marks belong on every syllable: wǒ yǒu liǎng gè jiějie. Without them the sound is only half there.',
            },
            { do: 'Tell Xiaoyu what you liked', see: 'She laughs and says: “谢谢！” You noticed that her squares were even and her tone marks were neat, and that is the reader’s job: say what works as well as what to fix.' },
          ],
          record: 'Pick one line of your own draft and find one thing to fix in it, as Xiaoyu’s reader would.',
          after: 'Reading a draft as a reader is a skill for the next lesson, too.',
        },
      },
      {
        solve: {
          title: 'Count the strokes',
          prompt: '我 has 7 strokes and 们 has 5 strokes. How many strokes are there in 我们, “we”?',
          answer: 12,
          unit: 'strokes',
          hints: ['Add the two counts.', '7 + 5.'],
          solution: '我 is 7 and 们 is 5. 7 + 5 = 12 strokes. Counting strokes by parts is a quick way to catch a missing stroke.',
        },
      },
      {
        check: {
          ask: 'You are not sure of a character you want to use. What should you do?',
          replies: ['Guess and hope', 'Look it up and check the tone', 'Leave it out forever', 'Copy it from a friend'],
          right: 1,
          why: 'Looking up costs ten seconds and makes the word yours. A guess goes onto the page and may stay wrong.',
        },
      },
      {
        check: {
          ask: 'Where does the tone mark go in “yǒu”?',
          replies: ['On y', 'On u', 'On o', 'Nowhere'],
          right: 2,
          why: 'When there is no a or e, the mark goes on o, as in yǒu and shuō. In xiū and duì it goes on the last letter.',
        },
      },
      { speak: { text: '我写中文。', say: 'Wǒ xiě Zhōngwén · wuh shyeh jong-wun', means: 'I write Chinese' } },
      { speak: { text: '再写一次。', say: 'Zài xiě yí cì · dzigh shyeh yee tsuh', means: 'Write it once more' } },
      { speak: { text: '我早上七点起床。', say: 'Wǒ zǎoshang qī diǎn qǐchuáng', means: 'I get up at seven in the morning' } },
      { translate: { ask: 'Type the English meaning of 草稿.', accept: ['draft', 'a draft', 'first draft', 'rough draft', 'the draft'], hint: 'The first version' } },
      { translate: { ask: 'Type in pinyin: write it once more.', accept: ['Zài xiě yí cì.', 'zai xie yi ci', 'zài xiě yí cì', 'zai xie yici', '再写一次'], hint: 'zai + xie + yi ci' } },
      { listen: { text: '请再写一次。', ask: 'What did she ask you to do?', replies: ['Write it once more', 'Read it aloud', 'Hand it in'], right: 0, why: 'Qǐng zài xiě yí cì: please write it once more. 写 is write; reading aloud would use 读.' } },
      { pause: PAUSE },
      { explain: { ask: 'Explain how you write and check each sentence of your draft.', look: ['pinyin', 'stroke', 'order', 'squares', 'aloud', 'tone'], model: 'I say it aloud, write the pinyin with tone marks, write the characters one to a square in the right stroke order, and read it back aloud before going on to the next sentence.' } },
      { say: 'If a sentence will not come out right, say it simpler. 我有一个姐姐 is a perfectly good sentence, and a short true sentence beats a long wrong one.' },
      { say: 'Draft done means draft done. Put it away overnight if you can. Fresh eyes find twice the mistakes, and that is next lesson.' },
    ],
    recap: [
      'Write one sentence at a time: say it, pinyin with tone marks, characters in squares, read it back.',
      'Tone marks: on a, else e or o; in iu and ui, on the second letter. Every syllable has its mark except light ones.',
      'Look up what you are unsure of and keep your own word list; use only words you can check.',
      'Expect small mistakes in a first draft: a box left open, 二 for 两, a time after the verb.',
    ],
    words: [
      { term: '草稿 (cǎogǎo)', means: 'draft', say: 'tsow-gow' },
      { term: '拼音 (pīnyīn)', means: 'pinyin', say: 'peen-yeen' },
      { term: '声调 (shēngdiào)', means: 'tone', say: 'shung-dyow' },
      { term: '笔画 (bǐhuà)', means: 'stroke', say: 'bee-hwah' },
      { term: '笔顺 (bǐshùn)', means: 'stroke order', say: 'bee-shwun' },
      { term: '田字格 (tiánzìgé)', means: 'practice grid for characters', say: 'tyen-dzuh-guh' },
      { term: '练习 (liànxí)', means: 'practice', say: 'lyen-shee' },
      { term: '再 (zài)', means: 'again', say: 'dzigh (falling)' },
    ],
    homework: {
      deed: 'Write the first draft of your “My Day” page by hand',
      how: '1. Use squared paper or draw a 田字格 grid. Write your five sentences, one to a square, pinyin with tone marks above.\n2. Below, write your six day-lines the same way, each with the time first.\n3. Look up any character you are unsure of; add it to a small list with its pinyin.\n4. Read the whole draft aloud once. Do not fix anything yet: put the page away and keep it.',
      link: 'https://www.mdbg.net/chinese/dictionary',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chin102-15',
    title: 'Your project, step three: check it and make it better',
    minutes: 13,
    goals: [
      'Check a draft against a list, line by line',
      'Read it aloud and record it to find what the eye misses',
      'Take corrections from another person and fix the page',
    ],
    steps: [
      {
        say: 'Your draft is done. Today you do what makes work good: you check it. Real writers spend as long checking as writing, and so will you.',
        board: {
          title: 'Step three: check and improve',
          lines: [
            'Check against your list, line by line',
            'Read it aloud and record yourself',
            'Ask a second person to read it',
            'Fix, and keep a note of what you fixed',
          ],
        },
      },
      {
        say: 'Check one thing at a time. A single pass for everything misses things. Make four passes: strokes, tone marks, grammar words, then the whole meaning.',
        board: {
          title: 'Four passes',
          lines: [
            '1. Strokes: boxes closed, no dot missing, even squares',
            '2. Pinyin: a tone mark on every syllable',
            '3. Words: 两/个, 没有, 也, time before verb',
            '4. Meaning: is every fact true?',
          ],
        },
      },
      { say: 'Why separate passes? Because your eye sees what you meant, not what you wrote. A pass for one thing keeps your attention on that thing.' },
      { say: 'Start with strokes, and count those of any character you doubt. A count that differs from the dictionary’s means a stroke is missing or doubled.' },
      { say: 'Mark every doubt with a pencil dot. Do not fix as you go. Count the dots at the end. A page with six dots has six small jobs, and that is easy.' },
      { phrase: { text: '检查', say: 'jiǎnchá · jyen-chah', means: 'to check' } },
      { phrase: { text: '读一遍', say: 'dú yí biàn · doo yee byen', means: 'read it through once' } },
      { phrase: { text: '我错了。', say: 'Wǒ cuò le · wuh tswoh luh', means: 'I made a mistake' } },
      { phrase: { text: '我改一下。', say: 'Wǒ gǎi yíxià · wuh guy yee-shyah', means: 'I will fix it' } },
      {
        say: 'Next, read it aloud and record it on your phone. Your ear catches what your eye skips: a wrong tone, a stumble, a missing word.',
        board: {
          title: 'Aloud and recorded',
          lines: [
            'Record one clean reading, sentence by sentence',
            'Play it back and follow the page with a finger',
            'Mark every stumble: that is a doubt',
            'Fix the page, not just the recording',
          ],
        },
      },
      {
        say: 'Then a second person: a teacher, classmate or language partner. Ask “Is anything wrong or odd?” Listen, say thanks, and do not argue.',
        board: {
          title: 'Getting a good check',
          lines: [
            'Ask a specific question: 哪里不对？ Where is it wrong?',
            'Ask for the reason, not only the fix',
            'Say 谢谢. Never argue at once',
            'Share only the page, no private details',
          ],
        },
      },
      { say: 'You will find mistakes. Everyone does, even teachers. A mistake found by you costs a minute. A mistake found by a stranger costs trust.' },
      { say: 'Keep a mistake log, three columns: what I wrote, what it should be, why. Your own mistakes repeat. A short log tells you which ones to watch.' },
      {
        code: {
          title: 'Fix the four mistakes',
          kind: 'write',
          prompt: 'Here is a draft in pinyin with four mistakes: èr where liǎng belongs, a wrong way to say no, a misplaced also, and a time after the verb. Rewrite it correctly.',
          starter: 'Wǒ yǒu èr gè jiějie. Wǒ yǒu bù dìdi. Wǒ yǒu yě yí gè mèimei. Wǒ chī fàn wǎnshang qī diǎn.',
          tests: [
            { name: 'Two older sisters with liǎng gè', uses: '(liǎng|liang) (gè|ge) (jiějie|jiejie)', flags: 'i' },
            { name: 'No more èr gè', lacks: '(èr|er) (gè|ge)', flags: 'i' },
            { name: 'No younger brother with méiyǒu', uses: '(méiyǒu|meiyou) (dìdi|didi)', flags: 'i' },
            { name: 'No more bù dìdi', lacks: '(bù|bu) (dìdi|didi)', flags: 'i' },
            { name: 'Also before the verb: yě yǒu', uses: '(yě|ye) (yǒu|you)', flags: 'i' },
            { name: 'The time before the verb', uses: '(wǎnshang|wanshang) (qī|qi) (diǎn|dian) (chī|chi)', flags: 'i' },
          ],
          hints: ['Two things take liǎng, and 个 stays: liǎng gè jiějie.', 'No is méiyǒu. Also goes before the verb. Time goes before chī fàn.'],
          solution: 'Wǒ yǒu liǎng gè jiějie. Wǒ méiyǒu dìdi. Wǒ yě yǒu yí gè mèimei. Wǒ wǎnshang qī diǎn chī fàn.',
          review: 'The professor checks that each of the four mistakes is mended and the meaning has not changed.',
          after: 'Those are the four mistakes you will meet most. Now you know where to look for them on your own page.',
        },
      },
      {
        solve: {
          title: 'How accurate was the draft?',
          prompt: 'You check 20 characters in your draft and find 3 wrong. What percent are right?',
          answer: 85,
          unit: 'percent',
          hints: ['17 of 20 are right.', '17 ÷ 20 × 100.'],
          solution: '20 − 3 = 17 right. 17 ÷ 20 = 0.85, which is 85 percent. Good for a first draft, and fixing three characters finishes the job.',
        },
      },
      {
        check: {
          ask: 'Why check in separate passes, one thing at a time?',
          replies: ['It is more fun', 'Your eye sees what you meant, so one focus at a time catches more', 'It takes less time', 'The teacher requires it'],
          right: 1,
          why: 'Your eye fills in what you meant to write. One pass, one focus keeps your attention on that thing.',
        },
      },
      {
        check: {
          ask: 'A friend tells you a line is wrong. What is the best reply?',
          replies: ['You are mistaken', 'Say 谢谢 and ask why', 'Delete the line', 'Say nothing'],
          right: 1,
          why: 'Thank them, then ask the reason. The reason teaches you the rule, not only the one fix.',
        },
      },
      { speak: { text: '我检查一下。', say: 'Wǒ jiǎnchá yíxià · wuh jyen-chah yee-shyah', means: 'I will check it' } },
      { speak: { text: '我错了。', say: 'Wǒ cuò le · wuh tswoh luh', means: 'I made a mistake' } },
      { speak: { text: '谢谢你！', say: 'Xièxie nǐ! · shyeh-shyeh nee', means: 'Thank you!' } },
      { translate: { ask: 'Type the English meaning of 检查.', accept: ['check', 'to check', 'inspect', 'to inspect', 'checking'], hint: 'What you do to a draft' } },
      { translate: { ask: 'Type in pinyin: I made a mistake.', accept: ['Wǒ cuò le.', 'wo cuo le', 'wǒ cuò le', 'wo cuole', '我错了'], hint: 'wo + cuo + le' } },
      { listen: { text: '我改一下。', ask: 'What is the speaker going to do?', replies: ['Fix it', 'Read it', 'Hand it in'], right: 0, why: 'Wǒ gǎi yíxià: I will fix it. 改 gǎi is to change or correct.' } },
      { pause: PAUSE },
      { note: { prompt: 'Start a mistake log with three columns: what I wrote, what it should be, and why. Put in at least three real mistakes from your draft.', example: 'Wrote 二个姐姐 → 两个姐姐: two things take 两 before 个' } },
      { say: 'Then re-check only what you changed. A fix can break something next to it, and that is the commonest way for a new mistake to get onto a good page.' },
      { say: 'Fix the page now, and read it aloud again. A page that has been checked four ways is ready to show, and that is next.' },
      { say: 'One more habit: put the log where you will see it. Your three most common mistakes will cover most of what you do wrong from now on.' },
    ],
    recap: [
      'Check in four passes: strokes, pinyin tone marks, grammar words (两/个, 没有, 也, time order), then meaning.',
      'Read aloud and record yourself. Your ear finds what your eye misses.',
      'Ask a second person: 哪里不对？ Say 谢谢, ask the reason and do not argue.',
      'Keep a mistake log: what I wrote, what it should be, why.',
    ],
    words: [
      { term: '检查 (jiǎnchá)', means: 'to check', say: 'jyen-chah' },
      { term: '错 (cuò)', means: 'wrong; a mistake', say: 'tswoh (falling)' },
      { term: '改 (gǎi)', means: 'to change, to correct', say: 'guy (low)' },
      { term: '读 (dú)', means: 'to read aloud', say: 'doo (rising)' },
      { term: '录音 (lùyīn)', means: 'recording; to record', say: 'loo-yeen' },
      { term: '老师 (lǎoshī)', means: 'teacher', say: 'low-shrr' },
      { term: '帮助 (bāngzhù)', means: 'to help; help', say: 'bahng-joo' },
      { term: '哪里不对 (nǎlǐ bú duì)', means: 'where is it wrong?', say: 'nah-lee boo dway' },
    ],
    homework: {
      deed: 'Check your “My Day” page four ways and fix it',
      how: '1. Check your draft in four passes with a pencil: strokes, tone marks, 两/个/没有/也/time order, then whether every fact is true. Put a dot at every doubt.\n2. Read it aloud and record it on your phone. Play it back with a finger on the page.\n3. Ask one person (a teacher, classmate or language partner) to read it and tell you what is wrong. Share only the page.\n4. Fix the page, and write your mistake log with at least three entries. Keep the log and the corrected page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chin102-16',
    title: 'Your project, step four: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Make a clean final copy and a 60-second recording',
      'Show the project to a real person',
      'Describe the project honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'This is the last step. Your page is checked. Today you finish it, show it, and learn how to describe it to someone who might hire you or teach you.',
        board: {
          title: 'Step four: finish and show',
          lines: [
            'A clean final copy, from your corrected draft',
            'A 60-second recording of you reading it',
            'Show it to a real person',
            'Say what you did, truthfully',
          ],
        },
      },
      {
        say: 'First the clean copy. Write it fresh on a new sheet, slowly, from your corrected draft. There is no clock now, and neatness is part of the point.',
        board: {
          title: 'The final copy',
          lines: [
            'Title: 我的一天',
            'Your five sentences, pinyin above',
            'Your six day-lines',
            'Your name, first name only, and the date big to small',
          ],
        },
      },
      { say: 'Put the date at the bottom, in Chinese order: 二〇二六年十二月 and the day. Then photograph the page flat in good light, so every character can be read.' },
      { say: 'Next, the recording. Read the page aloud slowly, with the tones as well as you can. Sixty seconds is plenty. Pick the best of three tries.' },
      { phrase: { text: '完成了！', say: 'Wánchéng le! · wahn-chung luh', means: 'It is finished!' } },
      { phrase: { text: '请看我的一天。', say: 'Qǐng kàn wǒ de yì tiān · cheeng kahn wuh duh yee tyen', means: 'Please look at my day' } },
      { phrase: { text: '我会写四十个字。', say: 'Wǒ huì xiě sìshí gè zì · wuh hway shyeh suh-shrr guh dzuh', means: 'I can write forty characters' } },
      { say: '会 here means “can”, as in having learned how; 还 means “still”. Put your own true number in place of 四十. Never claim more.' },
      { phrase: { text: '我还要学。', say: 'Wǒ hái yào xué · wuh high yow shweh', means: 'I still want to learn' } },
      {
        say: 'Show it to a real person: the page and the recording. Ask for one thing they liked and one thing to improve. That ends the project.',
        board: {
          title: 'Showing your work',
          lines: [
            'Pick one person who will be kind and honest',
            'Show the page, then play the recording',
            'Ask: one thing good, one thing to improve',
            'Say thank you, and write down what they said',
          ],
        },
      },
      {
        say: 'Now what it is worth. A project like this can go on a résumé, in a portfolio or in an interview. The rule is the same: be specific and honest.',
        board: {
          title: 'A résumé (简历 jiǎnlì) line, honestly',
          lines: [
            'Studying Mandarin (beginner), self-study',
            'Wrote a one-page Chinese introduction with pinyin',
            'Can write about __ characters (your own true count)',
            'Do not say “fluent”. Say what you can do.',
          ],
        },
      },
      { say: 'List only what is real. Name a course you really took, or write “self-study”. A school or a certificate that does not exist can end a job offer.' },
      { say: 'In a portfolio, show the page and the recording, with a line saying what each is, and the date. Small real things beat a big claim.' },
      {
        say: 'If asked why you study Chinese, give a reason and what you did: “I want to work with Chinese-speaking customers. I wrote a page about my day.”',
        board: {
          title: 'Two sentences for an interview',
          lines: [
            '1. Why: “I am learning Mandarin because …”',
            '2. What: “So far I have written a page about my day …”',
            '3. Next: “I am working on …”',
            'Short, true, and specific',
          ],
        },
      },
      { say: 'Be ready for “Say something in Chinese.” You can: 你好，我叫 and your name, 我学中文. Three short sentences you can say well beat ten you cannot.' },
      { say: 'What next? CHIN 103 is Getting Things Done in Chinese: ordering, measure words and money. Later classes take you on to reading and conversation.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two honest résumé lines about this project in English: what you made and what you can do, with no claim of being fluent. 15 to 50 words.',
          starter: 'Studying Mandarin Chinese ____.',
          tests: [
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Says Mandarin or Chinese', uses: 'Mandarin|Chinese', flags: 'i' },
            { name: 'Says what you made: page, introduction or recording', uses: 'page|introduction|recording|schedule', flags: 'i' },
            { name: 'Says what you can do', uses: '(can|able to|wrote|write)', flags: 'i' },
            { name: 'No claim of being fluent or advanced', lacks: 'fluen|advanced|expert|native[- ]level|native speaker of Chinese', flags: 'i' },
          ],
          hints: ['Start: Studying Mandarin (beginner). Then what you made.', 'Say what you can do, with your own true count of characters, and that you can talk about family and time.'],
          solution: 'Studying Mandarin (beginner), self-study. Wrote a one-page Chinese introduction with pinyin and recorded myself reading it. Can write about thirty characters from my own list and talk about my family and my day.',
          review: 'The professor looks for specific, honest, modest claims, with something real made.',
          after: 'That is a line any recruiter would believe, which is the most useful kind.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for a beginner after this class?',
          replies: ['Fluent in Mandarin', 'Studying Mandarin (beginner): wrote a one-page introduction with pinyin', 'Native-level Chinese', 'Advanced Chinese writer'],
          right: 1,
          why: 'Say what you did and your level. “Fluent” would be found out in the first minute of a real conversation.',
        },
      },
      {
        check: {
          ask: 'After showing your work, what should you ask the person?',
          replies: ['Nothing, they are busy', 'One thing they liked and one thing to improve', 'To sign it', 'To keep it'],
          right: 1,
          why: 'Two questions give you praise to keep and a fix to make. That turns showing the work into learning.',
        },
      },
      { speak: { text: '完成了！', say: 'Wánchéng le! · wahn-chung luh', means: 'It is finished!' } },
      { speak: { text: '请看我的一天。', say: 'Qǐng kàn wǒ de yì tiān · cheeng kahn wuh duh yee tyen', means: 'Please look at my day' } },
      { speak: { text: '我还要学。', say: 'Wǒ hái yào xué · wuh high yow shweh', means: 'I still want to learn' } },
      { translate: { ask: 'Type the English meaning of 简历.', accept: ['resume', 'résumé', 'a resume', 'cv', 'curriculum vitae', 'a résumé'], hint: 'You send it with a job application' } },
      { translate: { ask: 'Type in pinyin: It is finished!', accept: ['Wánchéng le!', 'wancheng le', 'wánchéng le', 'wan cheng le', '完成了'], hint: 'wan + cheng + le' } },
      { listen: { text: '请看我的一天。', ask: 'What is she asking?', replies: ['Please look at my day', 'Please read it aloud', 'Please check it'], right: 0, why: 'Qǐng kàn wǒ de yì tiān: please look at my day. 看 kàn is to look; reading aloud would be 读.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write your own two sentences for an interview: why you are learning Chinese, and what you have done so far, including this project.', example: 'I am learning Mandarin to work with customers. I wrote a page about my day.' } },
      { say: 'Keep the folder. Add to it in CHIN 103 and 104. In a year you will have a record of how far you came, which is worth a lot.' },
      { say: 'You started with ten characters. Now you have a page, a recording and a story. That is real, and no one can take it from you.' },
    ],
    recap: [
      'Finish with a clean copy, a flat photo, and a 60-second recording, the best of three.',
      'Show it to a real person, and ask for one good thing and one thing to improve.',
      'Describe it honestly on a résumé: your level and what you made, never “fluent”.',
      'In an interview: why, what you did, and what is next. In a portfolio: the page, the recording, the date.',
    ],
    words: [
      { term: '完成 (wánchéng)', means: 'to finish, to complete', say: 'wahn-chung' },
      { term: '作品 (zuòpǐn)', means: 'a piece of work', say: 'dzwoh-peen' },
      { term: '展示 (zhǎnshì)', means: 'to show, to display', say: 'jahn-shrr' },
      { term: '简历 (jiǎnlì)', means: 'résumé', say: 'jyen-lee' },
      { term: '面试 (miànshì)', means: 'interview', say: 'myen-shrr' },
      { term: '继续 (jìxù)', means: 'to continue', say: 'jee-shyoo' },
      { term: '下一步 (xià yí bù)', means: 'the next step', say: 'shyah yee boo' },
      { term: '看 (kàn)', means: 'to look, to watch', say: 'kahn (falling)' },
    ],
    homework: {
      deed: 'Finish “My Day”: clean copy, recording, and show it to someone',
      how: '1. Write a clean final copy of your corrected page on a new sheet: title, five sentences with pinyin, six day-lines, first name and the date in Chinese order.\n2. Photograph it flat in good light. Record yourself reading it in 60 seconds, the best of three tries.\n3. Show the page and the recording to one real person and ask for one thing good and one to improve. Write their answers down.\n4. Write your résumé line and your two interview sentences, and keep the photo, the recording and the lines together in one folder.',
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
  {
    ask: 'You are writing 中 (zhōng, middle). Which stroke is written last?',
    replies: ['The bottom of the box', 'The line down through the middle', 'The left side of the box', 'The top of the box'],
    right: 1,
    why: 'A box with a line through it: box first, line last. The same idea gives 国 its closing bottom line.',
  },
  {
    ask: 'You meet a new character 钱 with 钅 on the left. What is the best first guess about its meaning?',
    replies: ['Something made of metal, or money', 'Something about water', 'Something about speech', 'Something about trees'],
    right: 0,
    why: '钅 is the metal radical. 钱 qián means money. A radical gives the category, so check the exact word in a dictionary.',
  },
  {
    ask: 'In 饭 (fàn, meal), the part 反 (fǎn) is most likely which kind of part?',
    replies: ['The radical, hinting at food', 'A sign for the tone', 'A decoration', 'The sound part, hinting at how it is said'],
    right: 3,
    why: 'The 饣 on the left hints at food, and the 反 on the right is the sound hint: fǎn is close to fàn.',
  },
  {
    ask: 'Which sentence says “I have two younger sisters”?',
    replies: ['我有二个妹妹。', '我有两妹妹。', '我有两个妹妹。', '我有不妹妹。'],
    right: 2,
    why: 'Two things take 两 and need the measure word 个. 二个 and a missing 个 are the two common mistakes, and 不 cannot be used to negate 有.',
  },
  {
    ask: '“我家有爸爸、妈妈、哥哥和我。” How many people are in the family?',
    replies: ['Three', 'Four', 'Five', 'Six'],
    right: 1,
    why: 'Dad, mom, older brother and “me”: four people, so 我家有四口人. 和 joins the last two.',
  },
  {
    ask: 'Which says 2:15?',
    replies: ['两点三刻', '两点一刻', '三点一刻', '一点三刻'],
    right: 1,
    why: 'One 刻 is fifteen minutes: 两点一刻 is 2:15. 两点三刻 is 2:45, 三点一刻 is 3:15 and 一点三刻 is 1:45.',
  },
  {
    ask: 'How do you write December 4, 2026 in the Chinese order?',
    replies: ['十二月四号二〇二六年', '四号十二月二〇二六年', '二〇二六年四号十二月', '二〇二六年十二月四号'],
    right: 3,
    why: 'The date runs from big to small: year, month, day. The other orders are the English habits that do not work in Chinese.',
  },
  {
    ask: 'On a sign-up form, which field asks for the visitor’s age?',
    replies: ['姓名', '电话', '年龄', '地址'],
    right: 2,
    why: '年龄 niánlíng is age. 姓名 is name, 电话 is phone and 地址 is address.',
  },
  {
    ask: 'How is the digit 1 usually read in a phone number or room number?',
    replies: ['yāo', 'yī', 'liǎng', 'shí'],
    right: 0,
    why: 'Yāo, so that on a noisy line it cannot be heard as qī, seven. Yī is for counting.',
  },
  {
    ask: 'Which résumé line is honest for a beginner who finished this class’s project?',
    replies: ['Fluent in Mandarin', 'Studying Mandarin (beginner): wrote a one-page introduction with pinyin', 'Advanced Chinese writer', 'Native-level Chinese'],
    right: 1,
    why: 'Say your level and what you made. A modest, specific line is believed, and a claim of fluency fails in the first conversation.',
  },
];
