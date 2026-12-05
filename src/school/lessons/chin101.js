// CHIN 101 — First Words, Pinyin & the Four Tones. Professor Meilin Ouyang, the
// Four Tones Room in the Moon Gate Pavilion. The first Mandarin class: the four
// tones and the neutral tone, pinyin (every initial and final, the tricky q, x,
// zh and ü, where the tone mark goes), the greetings and the tone changes in
// 你好 and 不客气, and first sentences with 是, 叫 and 吗. Everything is taught
// in pinyin with a few characters shown; writing characters starts in CHIN 102.
// A `say` line gives the pinyin first, then a plain-letter respelling an English
// speaker can read. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chin101-1',
    title: 'The four tones and the neutral tone: mā, má, mǎ, mà, ma',
    minutes: 12,
    goals: [
      'Hear the difference between the four tones',
      'Say mā, má, mǎ and mà with the right pitch shape',
      'Say a neutral-tone syllable lightly and shortly',
    ],
    steps: [
      {
        say: '你好！Welcome to the Four Tones Room. See the four colored lines over the board? They are the most important thing in this class.',
        board: {
          title: 'CHIN 101 · The Four Tones',
          lines: [
            'Mandarin is a tonal language',
            'The pitch of a syllable is part of the word',
            'Four tones, and a light neutral one',
            'Same letters, different tone = a different word',
          ],
        },
      },
      { say: 'In English, pitch shows feeling. Raise your voice at the end and a statement becomes a question, but the words stay the same.' },
      { say: 'In Mandarin, pitch builds the word itself. Change the pitch and you have said a different word. That pitch pattern is the tone.' },
      {
        say: 'Picture your voice on a ladder of five steps. Five is the top of your range, one is the bottom. Each tone is a path on that ladder.',
        board: {
          title: 'The four tones',
          lines: [
            '1  mā  妈  high and level      5 → 5',
            '2  má  麻  rising              3 → 5',
            '3  mǎ  马  low, dipping        2 → 1 → 4',
            '4  mà  骂  sharp falling       5 → 1',
            'Mark on the vowel: ¯  ˊ  ˇ  ˋ',
          ],
        },
      },
      { phrase: { text: '妈', say: 'mā · mah (high and level, like a held note)', means: 'mother' } },
      { say: 'Tone one is the easy one. Pick a comfortable high note and hold it. Don’t let it drift up or down.' },
      { phrase: { text: '麻', say: 'má · mah (rising, like “What?”)', means: 'hemp (a plant used for rope and cloth)' } },
      { say: 'Tone two rises, the way you say “What?” when you are surprised. Start in the middle and slide up.' },
      { phrase: { text: '马', say: 'mǎ · mah (low, then a small lift)', means: 'horse' } },
      { say: 'Tone three goes low. Drop to the bottom of your voice. Said alone, it dips and comes up a little. In a sentence it mostly stays low.' },
      { phrase: { text: '骂', say: 'mà · mah (a short, hard fall)', means: 'to scold' } },
      { say: 'Tone four falls hard, like a firm “No!” Start high and drop straight to the bottom.' },
      { speak: { text: '妈', say: 'mā · mah (high and level)', means: 'mother' } },
      { speak: { text: '麻', say: 'má · mah (rising)', means: 'hemp' } },
      { speak: { text: '骂', say: 'mà · mah (falling)', means: 'to scold' } },
      {
        check: {
          ask: 'Your voice starts in the middle and slides up, like a surprised “Huh?” Which tone is that?',
          replies: ['Tone one', 'Tone two', 'Tone three', 'Tone four'],
          right: 1,
          why: 'Rising from the middle is tone two, má. Tone one stays level, three goes low, and four falls.',
        },
      },
      // the first lab: the tone lines at the demonstration table
      {
        lab: {
          title: 'Tracing the four tone lines',
          at: 0,
          intro: 'Come to the demonstration table. The colored lines on the board are the four tones. Trace each with a finger, and hum it with me.',
          steps: [
            { do: 'Trace the first line and hum mā', see: 'The line is flat and high. Your hum is a steady note, like a singer holding one pitch. No wobble.' },
            { do: 'Trace the second line and hum má', see: 'The line starts in the middle and climbs. Your hum slides up, the way it does in “Really?”' },
            {
              do: 'Trace the third line and hum mǎ',
              ask: 'Which description fits the third tone?',
              replies: ['It stays high and flat', 'It sinks low, then lifts a little at the end', 'It drops from the top in one stroke'],
              right: 1,
              why: 'Tone three sinks to the bottom of your range and, said alone, lifts a little at the end. Many learners flatten it, so make it low.',
            },
            {
              do: 'Listen to Professor Ouyang say mà like a firm “No!”',
              ask: 'Which line did her voice follow?',
              replies: ['The flat high line', 'The rising line', 'The line that falls from the top'],
              right: 2,
              why: 'A firm “No!” falls from high to low. That is tone four, mà.',
            },
            { do: 'Hum all four in a row: mā má mǎ mà', see: 'Level, up, down-and-up, down. Four shapes on one syllable. Your ear is already starting to catch them.' },
          ],
          record: 'In your own words: how does each tone move? Draw the four shapes if that helps.',
          after: 'Hearing those shapes is half of Mandarin. The more you hum them, the sooner they feel normal.',
        },
      },
      {
        say: 'There is a fifth sound: the neutral tone. It is light and short, with no shape of its own. Its pitch depends on the tone before it.',
        board: {
          title: 'The neutral tone',
          lines: [
            'No tone mark: ma',
            'Light and short; it borrows its pitch',
            '妈妈 māma — mom (second syllable neutral)',
            '爸爸 bàba — dad',
            '吗 ma — the question word (next lessons)',
          ],
        },
      },
      { phrase: { text: '妈妈', say: 'māma · mah-mah (the second one is light)', means: 'mom' } },
      { say: 'Now a famous sentence that uses all four. Mom rides a horse: Māma qí mǎ. And Mom scolds the horse: Māma mà mǎ. One tone changes everything.' },
      { speak: { text: '妈妈骑马。', say: 'Māma qí mǎ · mah-mah chee mah', means: 'Mom rides a horse' } },
      {
        say: 'Tones matter for every syllable, not just ma. Here are two more words, spelled the same way except for the tone.',
        board: {
          title: 'Same letters, new words',
          lines: [
            'shū  书  book      (tone 1)',
            'shù  树  tree      (tone 4)',
            'shú  熟  ripe      (tone 2)',
            'shǔ  鼠  mouse     (tone 3)',
          ],
        },
      },
      {
        check: {
          ask: 'You want to say “tree”. The word is shù. Which one do you say?',
          replies: ['High and level', 'Rising', 'Low and dipping', 'Sharp and falling'],
          right: 3,
          why: 'The mark in shù is a falling one, ˋ: tone four. Read the mark, and your voice follows it.',
        },
      },
      { translate: { ask: 'Type the pinyin for “horse”, with the tone mark or a number (tone 1 to 4).', accept: ['mǎ', 'ma3', 'ma 3'], lenient: false, hint: 'm + a, with the low, dipping tone' } },
      { translate: { ask: 'Type the pinyin for “mother”, with the tone mark or a number.', accept: ['mā', 'ma1', 'ma 1'], lenient: false, hint: 'm + a, high and level' } },
      { listen: { text: '马', ask: 'Which word did you hear?', replies: ['Horse (mǎ)', 'Mother (mā)', 'To scold (mà)'], right: 0, why: 'It dipped low and lifted a little: tone three, mǎ, horse. Mother is level and scold falls.' } },
      { pause: PAUSE },
      { note: { prompt: 'Describe each tone in your own words, and give one example word for each.', example: 'Tone 1 is high and level, like mā, mother.' } },
      { say: 'Good work. Today you heard the heart of Mandarin. Next time, we learn the spelling system that writes it all down.' },
    ],
    recap: [
      'Mandarin has four tones and a neutral one, and the tone is part of the word.',
      'Tone 1 is high and level, 2 rises, 3 goes low, 4 falls sharply. A tone mark sits over the vowel.',
      'The neutral tone is light and short and takes its pitch from the syllable before it, as in māma.',
      'Same letters with a different tone make a different word: mā, má, mǎ, mà.',
    ],
    words: [
      { term: '声调 (shēngdiào)', means: 'tone', say: 'shung-dyow' },
      { term: '轻声 (qīngshēng)', means: 'neutral tone', say: 'cheeng-shung' },
      { term: '妈 (mā)', means: 'mother', say: 'mah (high, level)' },
      { term: '麻 (má)', means: 'hemp', say: 'mah (rising)' },
      { term: '马 (mǎ)', means: 'horse', say: 'mah (low, dipping)' },
      { term: '骂 (mà)', means: 'to scold', say: 'mah (falling)' },
      { term: '妈妈 (māma)', means: 'mom', say: 'mah-mah' },
      { term: '爸爸 (bàba)', means: 'dad', say: 'bah-bah' },
      { term: '书 (shū)', means: 'book', say: 'shoo (high, level)' },
      { term: '树 (shù)', means: 'tree', say: 'shoo (falling)' },
    ],
    homework: {
      deed: 'Hum and say mā má mǎ mà ten times, and record yourself',
      how: 'Say mā má mǎ mà ten times, tracing each tone’s shape in the air with your hand. Then say the pairs shū/shù and mǎ/mà. Record one minute on your phone and listen back: is tone three really low, and tone four really falling?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chin101-2',
    title: 'Pinyin: every sound of Mandarin, and the tricky ones',
    minutes: 14,
    goals: [
      'Read a pinyin syllable from its initial, final and tone mark',
      'Say the tricky sounds q, x, zh and ü',
      'Put the tone mark on the right vowel',
    ],
    steps: [
      {
        say: 'Pinyin writes Mandarin sounds with the Latin alphabet. It is the standard in mainland China, and it is how you will type Chinese on any phone.',
        board: {
          title: 'Pinyin: how it works',
          lines: [
            'A syllable = initial + final + tone',
            'm + ā = mā · sh + uǐ = shuǐ',
            '21 initials, about 35 finals',
            'Some letters do NOT sound like English',
          ],
        },
      },
      { say: 'Pinyin looks like English, but the letters keep their own rules. Treat it like a new alphabet that happens to share letters.' },
      {
        say: 'Initials first. Most sound close to English, so I’ll group them. Watch for the pairs: they differ by a puff of air.',
        board: {
          title: 'The initials',
          lines: [
            'b p m f   d t n l   g k h',
            'j q x   zh ch sh r   z c s',
            'Puffed (aspirated): p t k q ch c',
            'Not puffed: b d g j zh z',
            'y and w start syllables: yī, wǒ',
          ],
        },
      },
      { say: 'The pairs are the secret. B is not English b. It is the unaspirated sound in “spy”. P is the puffed sound in “pie”.' },
      // the second lab: the paper test
      {
        lab: {
          title: 'The paper test for puffed sounds',
          at: 0,
          intro: 'Back to the demonstration table. I have a thin strip of paper. Hold it in front of your lips, and we will see which sounds puff.',
          steps: [
            { do: 'Hold the strip two fingers from your mouth', see: 'The strip hangs still. Today you are using it to see your breath.' },
            { do: 'Say bā', see: 'The strip barely moves. For b, d, g, the air is held back, as in English “spy”, “sty” and “sky”.' },
            { do: 'Say pā', see: 'The strip jumps away from your lips. For p, t, k there is a burst of air, as in English “pie”, “tie” and “kite”.' },
            {
              do: 'Say kǒu, the word for mouth',
              ask: 'Does the paper jump on k?',
              replies: ['Yes, k is a puffed sound', 'No, k is held back'],
              right: 0,
              why: 'K, like p and t, is puffed. Its partner g is not. The paper is the judge.',
            },
            {
              do: 'Say jī, then qī',
              ask: 'Which one puffs the paper?',
              replies: ['jī', 'qī'],
              right: 1,
              why: 'J and q are a pair: j is held back, q is puffed. Same for zh/ch and z/c.',
            },
          ],
          record: 'Write the six pairs: which of each pair is puffed?',
          after: 'In pinyin, b is not a “b” and d is not a “d”. They are the unpuffed partners of p and t. The paper never lies.',
        },
      },
      {
        say: 'Now the tricky ones. Q is a soft “ch” with your tongue flat behind your lower teeth and your lips spread, like a smile. Say qī, “chee”, with a smile.',
        board: {
          title: 'j  q  x  — the smile sounds',
          lines: [
            'j  jī   like “jeep”, tongue flat, lips spread',
            'q  qī   like “cheese”, tongue flat, lips spread',
            'x  xī   like “she”, but with the tongue flat',
            'Only with i and ü: ji qi xi, ju qu xu',
          ],
        },
      },
      { phrase: { text: '七', say: 'qī · chee (tongue flat, smiling)', means: 'seven' } },
      { phrase: { text: '西', say: 'xī · shee (tongue flat, smiling)', means: 'west' } },
      {
        say: 'Next, the curled-tongue set: zh, ch, sh and r. Curl your tongue tip up and back, as you would for “judge”, “church” and “shush”.',
        board: {
          title: 'zh  ch  sh  r  — the curled sounds',
          lines: [
            'zh  zhōng  like “j” in “judge”, tongue curled',
            'ch  chī    like “ch” in “church”, curled',
            'sh  shuǐ   like “sh” in “shush”, curled',
            'r   rì     like the “s” in “vision”, curled',
            'zhi chi shi ri: a buzzy vowel, “zhr”, “shr”',
          ],
        },
      },
      { phrase: { text: '吃', say: 'chī · chrr (tongue curled)', means: 'to eat' } },
      { phrase: { text: '水', say: 'shuǐ · shway (low tone)', means: 'water' } },
      { speak: { text: '七', say: 'qī · chee (smile, tongue flat)', means: 'seven' } },
      { speak: { text: '中国', say: 'Zhōngguó · joong-gwoh (tongue curled)', means: 'China' } },
      {
        say: 'Now the finals. Six simple vowels first, then the combinations. Note that e is not English “e”: say “uh”, as in “duh”.',
        board: {
          title: 'The finals',
          lines: [
            'a ah · o oh · e uh · i ee · u oo · ü ew (rounded)',
            'ai (eye) · ei (ay) · ao (ow) · ou (oh)',
            'an ahn · en uhn · ang ahng · eng uhng',
            'ong: “oong”, with the short “oo” of “book”',
            'ian sounds like “yen”: tiān',
          ],
        },
      },
      { say: 'One surprise: the i in zhi, chi, shi, ri, zi, ci and si is not “ee”. It is a buzz that carries on the consonant: shì is “shrr”.' },
      { say: 'And ü. Say “ee”, and keep your tongue still. Now round your lips as if for “oo”. That is ü, like the vowel in French “tu”.' },
      { speak: { text: '女', say: 'nǚ · nyew (say “nee” with rounded lips)', means: 'woman, female' } },
      { say: 'Spelling note: after j, q and x, ü is written as a plain u. So qù (to go) is really qü. After n and l the dots stay: nǚ, lǜ.' },
      { say: 'And a y or w starts any syllable that would begin with i, u or ü: yī is one, wǒ is I, yǔ is rain. They are spelling, not new sounds.' },
      {
        say: 'Last, where the tone mark goes. There are four rules, and you only need them in order.',
        board: {
          title: 'Where the tone mark goes',
          lines: [
            '1. a or e always takes it: hǎo, měi',
            '2. Otherwise o takes it: dōu, guó',
            '3. In iu and ui, the second one: liú, shuǐ',
            '4. Otherwise the one vowel: nǐ, kè',
            'i loses its dot when it takes the mark: nǐ',
          ],
        },
      },
      {
        check: {
          ask: 'The word for “nine” is jiu, tone three. Which spelling follows the rules?',
          replies: ['jǐu', 'jiǔ', 'jiū', 'jiù'],
          right: 1,
          why: 'In iu the mark goes on the second letter: jiǔ. The others are different tones or a misplaced mark.',
        },
      },
      {
        check: {
          ask: 'Which of these four syllables is said with the tongue CURLED back?',
          replies: ['xī', 'qī', 'jī', 'shī'],
          right: 3,
          why: 'Sh is curled. J, q and x are the flat, smiling set. That is the biggest mix-up for new learners.',
        },
      },
      { translate: { ask: 'Type the pinyin for “water”, with the tone mark or a number. It is tone three, and the mark goes on the second vowel.', accept: ['shuǐ', 'shui3', 'shui 3'], lenient: false, hint: 'sh + u + i, with the low tone' } },
      { translate: { ask: 'Type the pinyin for “tea”: ch + a, with the rising tone. Use the tone mark or a number.', accept: ['chá', 'cha2', 'cha 2'], lenient: false, hint: 'ch, then a with a rising mark' } },
      { listen: { text: '七', ask: 'Which syllable did you hear?', replies: ['xī', 'chī', 'qī'], right: 2, why: 'It began with a smiling “ch”, not a curled one: qī, seven. Xī begins like “sh”, and chī with a curled ch.' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would say q and x, and how they differ from zh, ch and sh.',
          look: ['tongue', 'flat', 'curled', 'smile', 'lips'],
          model: 'J, q and x keep the tongue flat behind the lower teeth with the lips spread, like a smile. Zh, ch and sh curl the tongue tip up and back.',
        },
      },
      { say: 'You now know how every Mandarin syllable is built. The sounds stay the same all your life, so it is worth getting them right now.' },
    ],
    recap: [
      'A pinyin syllable is an initial, a final and a tone. Y and w start syllables that begin with i, u or ü.',
      'Pairs differ by a puff of air: b/p, d/t, g/k, j/q, zh/ch, z/c. The first of each is not puffed.',
      'J, q, x are flat-tongued and smiling. Zh, ch, sh, r are curled. Ü is “ee” with rounded lips.',
      'The tone mark goes on a or e first, then o, then the second vowel in iu and ui, and otherwise on the only vowel.',
    ],
    words: [
      { term: '拼音 (pīnyīn)', means: 'pinyin, the spelling of sounds', say: 'peen-yeen' },
      { term: '七 (qī)', means: 'seven', say: 'chee (smile)' },
      { term: '西 (xī)', means: 'west', say: 'shee (smile)' },
      { term: '吃 (chī)', means: 'to eat', say: 'chrr (curled)' },
      { term: '水 (shuǐ)', means: 'water', say: 'shway' },
      { term: '茶 (chá)', means: 'tea', say: 'chah' },
      { term: '中国 (Zhōngguó)', means: 'China', say: 'joong-gwoh' },
      { term: '女 (nǚ)', means: 'woman, female', say: 'nyew (rounded lips)' },
      { term: '九 (jiǔ)', means: 'nine', say: 'jyoh (low tone)' },
      { term: '请 (qǐng)', means: 'please', say: 'cheeng' },
    ],
    homework: {
      deed: 'Set up a pinyin keyboard and type three words',
      how: 'On your phone or computer, add the Chinese (Simplified) pinyin keyboard. Type nihao, xiexie and zhongguo, and choose the characters it offers. Then read q, x, zh and ch aloud from the chart in this lesson ten times.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chin101-3',
    title: 'Greetings and tone changes: “nǐ hǎo”, “bú kèqi”',
    minutes: 12,
    goals: [
      'Greet, thank, apologize and say goodbye in Mandarin',
      'Say two third tones in a row correctly',
      'Change 不 to bú before a fourth tone',
    ],
    steps: [
      {
        say: 'Today you get real phrases. The most famous Chinese phrase of all is “nǐ hǎo”, and it hides a tone secret.',
        board: {
          title: 'Greetings and tone changes',
          lines: [
            '你好 nǐ hǎo — hello',
            '谢谢 xièxie — thank you',
            '不客气 bú kèqi — you’re welcome',
            '对不起 duìbuqǐ — I’m sorry',
            '再见 zàijiàn — goodbye',
          ],
        },
      },
      { say: 'Mandarin speakers often greet by title. Lǎoshī hǎo means hello, teacher. You can use it with any teacher, young or old.' },
      { phrase: { text: '你好', say: 'nǐ hǎo · nee how', means: 'Hello' } },
      { say: 'Both syllables are tone three. But two third tones in a row are hard to say, so the first one rises, like a tone two.' },
      {
        say: 'This is the first tone change. Write it with the original marks, but say it with the change.',
        board: {
          title: 'Tone change 1: two thirds',
          lines: [
            'Written: nǐ hǎo',
            'Said:    ní hǎo',
            'Third + third → second + third',
            'Third before 1, 2, 4: stays low (half-dip)',
          ],
        },
      },
      { speak: { text: '你好', say: 'ní hǎo · nee how (first one rises)', means: 'Hello' } },
      { phrase: { text: '谢谢', say: 'xièxie · shyeh-shyeh (second one light)', means: 'Thank you' } },
      { phrase: { text: '不客气', say: 'bú kèqi · boo kuh-chee', means: 'You’re welcome' } },
      {
        say: 'Why “bú” here? The word 不, meaning “not”, is bù. But before another fourth tone it becomes bú, rising. Bù kèqi would be two falls in a row.',
        board: {
          title: 'Tone change 2: 不 (not)',
          lines: [
            '不 is bù, a falling tone',
            'Before a 4th tone it becomes bú',
            '不客气 bú kèqi · 不对 bú duì',
            'Before 1, 2, 3 it stays bù',
            '不好 bù hǎo · 不来 bù lái · 不喝 bù hē',
          ],
        },
      },
      { speak: { text: '不客气', say: 'bú kèqi · boo kuh-chee', means: 'You’re welcome' } },
      {
        say: 'The number one, yī, changes too. It is yī when counted, yí before a fourth tone, and yì before the other three.',
        board: {
          title: 'Tone change 3: 一 (one)',
          lines: [
            'yī alone, or when counting: yī, èr, sān',
            'Before a 4th tone: yí  (yí gè)',
            'Before 1, 2, 3: yì  (yì tiān, yì nián, yì běn)',
            'You will use this with counting words in CHIN 102',
          ],
        },
      },
      { say: 'Pinyin writes the change for 不 and 一, but not the change for two thirds. That is only a spelling habit. Your mouth does all three.' },
      { phrase: { text: '对不起', say: 'duìbuqǐ · dway-boo-chee', means: 'I’m sorry' } },
      { say: 'In duìbuqǐ the 不 is light, a neutral bu. Many common words hide a light syllable like this, so listen for it.' },
      { phrase: { text: '没关系', say: 'méi guānxi · may gwahn-shee', means: 'It’s okay; never mind' } },
      // the market stall: Uncle Bao
      {
        lab: {
          title: 'Thanks and sorry at the fruit stall',
          at: 2,
          intro: 'Come over to the market stall. Uncle Bao sells apples, and he will say thank you, apologize and say hello. You reply.',
          steps: [
            { do: 'Greet Uncle Bao with 你好', see: 'Uncle Bao beams: “你好！你要什么？” He is asking what you would like. Say the rising ní first, then hǎo.' },
            {
              do: 'You pay for an apple, and Uncle Bao says 谢谢',
              ask: 'He says xièxie to you. What do you answer?',
              replies: ['Bú kèqi', 'Duìbuqǐ', 'Zàijiàn', 'Nǐ hǎo'],
              right: 0,
              why: 'When someone thanks you, you say bú kèqi: you’re welcome, no trouble.',
            },
            {
              do: 'You bump a crate. Say sorry.',
              ask: 'Which is the apology?',
              replies: ['Xièxie', 'Méi guānxi', 'Duìbuqǐ'],
              right: 2,
              why: 'Duìbuqǐ is “I’m sorry”. Méi guānxi is what the other person says back: it’s okay.',
            },
            {
              do: 'Uncle Bao laughs and answers you',
              ask: 'What does he say to say it’s fine?',
              replies: ['Méi guānxi', 'Nǐ hǎo', 'Bú kèqi'],
              right: 0,
              why: 'Méi guānxi means “it doesn’t matter”: the standard reply to a sorry.',
            },
            { do: 'Wave and say 再见', see: 'Uncle Bao waves back: “再见！明天见！” See you tomorrow. Zàijiàn is goodbye, said to anyone.' },
          ],
          record: 'Write the phrase pairs: thank you, and what answers it; sorry, and what answers it.',
          after: 'Those four lines cover most small encounters. People will answer you warmly if the tones are right.',
        },
      },
      { say: 'Replies to thanks are modest. Besides bú kèqi, people say bú yòng xiè: no need to thank me. A plain xièxie is polite everywhere.' },
      { say: 'One more common pair: “zǎo” and “wǎn’ān”. 早 is “morning!” and 晚安 is good night. The apostrophe keeps the two syllables apart.' },
      { phrase: { text: '晚安', say: 'wǎn’ān · wahn-ahn', means: 'Good night' } },
      { say: 'Add qǐng, please, to ask for things politely. Qǐng zuò means please sit down, and qǐng jìn, please come in.' },
      { speak: { text: '谢谢', say: 'xièxie · shyeh-shyeh', means: 'Thank you' } },
      { speak: { text: '再见', say: 'zàijiàn · dzigh-jyen', means: 'Goodbye' } },
      {
        check: {
          ask: 'You say 你好. What does your voice really do on nǐ, the first syllable?',
          replies: ['It dips low and stays there', 'It rises, like a second tone', 'It falls sharply', 'It stays high and level'],
          right: 1,
          why: 'Third plus third: the first becomes a rising tone, ní hǎo. The page keeps the original mark.',
        },
      },
      {
        check: {
          ask: 'Someone steps on your foot and says duìbuqǐ. What do you answer?',
          replies: ['Bú kèqi', 'Méi guānxi', 'Xièxie', 'Zàijiàn'],
          right: 1,
          why: 'Méi guānxi: it’s okay. Bú kèqi answers a thank-you, not a sorry.',
        },
      },
      { translate: { ask: 'Type the pinyin for “thank you”.', accept: ['xièxie', 'xiexie', 'xie4xie', 'xie4xie5', '谢谢'], hint: 'xiè, then a light xie' } },
      { translate: { ask: 'Type the pinyin for “goodbye” (it is two syllables).', accept: ['zàijiàn', 'zaijian', 'zai4jian4', '再见'], hint: 'zài…, then jiàn' } },
      { listen: { text: '没关系', ask: 'Which reply is this?', replies: ['Thank you', 'It’s okay, never mind', 'Goodbye'], right: 1, why: 'Méi guānxi: it’s okay. You say it after someone apologizes to you.' } },
      { pause: PAUSE },
      { note: { prompt: 'Write the two tone changes in your own words, with one example each.', example: 'Two thirds: nǐ hǎo is said ní hǎo. Bù before a fourth tone: bú kèqi.' } },
      { say: 'The tone changes are patterns, not exceptions. You will hear them in every conversation, and your mouth will do them for you.' },
    ],
    recap: [
      'Hello is nǐ hǎo, thank you is xièxie, you’re welcome is bú kèqi, goodbye is zàijiàn.',
      'Sorry is duìbuqǐ and the answer is méi guānxi.',
      'Two third tones in a row: the first rises. Written nǐ hǎo, said ní hǎo.',
      '不 is bù, but bú before a fourth tone, as in bú kèqi.',
    ],
    words: [
      { term: '你好 (nǐ hǎo)', means: 'hello', say: 'nee how' },
      { term: '谢谢 (xièxie)', means: 'thank you', say: 'shyeh-shyeh' },
      { term: '不客气 (bú kèqi)', means: 'you’re welcome', say: 'boo kuh-chee' },
      { term: '对不起 (duìbuqǐ)', means: 'I’m sorry', say: 'dway-boo-chee' },
      { term: '没关系 (méi guānxi)', means: 'it’s okay; never mind', say: 'may gwahn-shee' },
      { term: '再见 (zàijiàn)', means: 'goodbye', say: 'dzigh-jyen' },
      { term: '早 (zǎo)', means: 'morning! (short greeting)', say: 'dzow' },
      { term: '晚安 (wǎn’ān)', means: 'good night', say: 'wahn-ahn' },
      { term: '老师好 (lǎoshī hǎo)', means: 'hello, teacher', say: 'low-shrr how' },
      { term: '不 (bù)', means: 'not; no', say: 'boo (falling)' },
    ],
    homework: {
      deed: 'Use five Chinese greetings aloud in one day',
      how: 'Say nǐ hǎo, xièxie, bú kèqi, duìbuqǐ and zàijiàn aloud at least once each today, to a person, a pet or a mirror. Remember: nǐ hǎo is said ní hǎo. Record yourself and check the tones.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chin101-4',
    title: 'First sentences: “Wǒ shì …”, “Wǒ jiào …”, “… ma?”',
    minutes: 14,
    goals: [
      'Say who you are with 我是 and 我叫',
      'Ask a yes-or-no question by adding 吗',
      'Answer 是 or 不是, and introduce yourself',
    ],
    steps: [
      {
        say: 'Time for real sentences. They are simple to build in Mandarin, because verbs never change form: no tenses, no am, are, is.',
        board: {
          title: 'First sentences',
          lines: [
            '我是… wǒ shì… — I am…',
            '我叫… wǒ jiào… — my name is…',
            '你是…吗？ nǐ shì…ma? — are you…?',
            '是 shì — am, is, are, or “yes” · 不是 bú shì — “no”',
          ],
        },
      },
      { say: 'First, three pronouns. I, you and he or she. Wǒ, nǐ, tā. Tā is the same sound whether it means he or she.' },
      {
        say: 'Add men to make a pronoun plural: wǒmen is we. Nothing else in the sentence changes.',
        board: {
          title: 'We, you all, they',
          lines: [
            '我们 wǒmen — we',
            '你们 nǐmen — you (more than one)',
            '他们 / 她们 tāmen — they',
            'Add men; the verb stays the same',
          ],
        },
      },
      { phrase: { text: '我是学生。', say: 'Wǒ shì xuésheng · wuh shrr shweh-shung', means: 'I am a student' } },
      { say: 'The verb is shì: am, are, is. It is the same for everyone: wǒ shì, nǐ shì, tā shì. No am, are, is changes.' },
      { speak: { text: '我是学生。', say: 'Wǒ shì xuésheng · wuh shrr shweh-shung', means: 'I am a student' } },
      { say: 'Mandarin has no “a” or “the”. Wǒ shì xuésheng is just “I am student”. Say it that way and you are right.' },
      { phrase: { text: '你是老师。', say: 'Nǐ shì lǎoshī · nee shrr low-shrr', means: 'You are a teacher' } },
      {
        say: 'Your name uses a different verb: jiào, “to be called”. And the usual way to ask someone’s name is nǐ jiào shénme míngzi?',
        board: {
          title: 'Names',
          lines: [
            '我叫… wǒ jiào… — I am called…',
            '你叫什么名字？ nǐ jiào shénme míngzi?',
            'literally: you are called what name?',
            'Say your own name, as you say it in English',
          ],
        },
      },
      { phrase: { text: '你叫什么名字？', say: 'Nǐ jiào shénme míngzi? · nee jyow shun-muh meeng-dzuh', means: 'What is your name?' } },
      { speak: { text: '我叫', say: 'Wǒ jiào … · wuh jyow …', means: 'My name is … (add your own name)' } },
      { say: 'In Chinese names the family name comes first: in Wáng Lì, Wáng is the family name. For your own name, say it as you always do.' },
      { phrase: { text: '很高兴认识你。', say: 'Hěn gāoxìng rènshi nǐ · hun gow-sheeng run-shrr nee', means: 'Nice to meet you' } },
      {
        say: 'Now the question word. Take any statement and put ma on the end. Nothing else changes. Ma is neutral tone: light and short.',
        board: {
          title: 'Yes-or-no questions with 吗',
          lines: [
            '你是老师。 Nǐ shì lǎoshī.  You are a teacher.',
            '你是老师吗？ Nǐ shì lǎoshī ma?  Are you a teacher?',
            'Answer: 是 shì. Or: 不是 bú shì.',
            'No one word means “yes”: repeat the verb',
          ],
        },
      },
      { phrase: { text: '你好吗？', say: 'Nǐ hǎo ma? · nee how mah', means: 'How are you?' } },
      { say: 'The standard answer is “wǒ hěn hǎo”: I’m well. Hěn means very, but here it is light. With a word like hǎo, a plain statement needs it.' },
      { speak: { text: '我很好。', say: 'Wǒ hěn hǎo · wuh hun how', means: 'I’m well' } },
      { say: 'Hěn hǎo is two third tones in a row, so hěn rises, just as in nǐ hǎo: wǒ hén hǎo. The page keeps the original marks.' },
      // the second lab: the introduction at the stall
      {
        lab: {
          title: 'Introducing yourself to Uncle Bao',
          at: 2,
          intro: 'One more visit to the market stall. Uncle Bao would like to know who you are. Listen to his questions and choose your answers.',
          steps: [
            {
              do: 'Uncle Bao asks 你叫什么名字？',
              ask: 'What is he asking?',
              replies: ['What is your name?', 'How are you?', 'Where are you from?'],
              right: 0,
              why: 'Jiào means “is called”, and shénme míngzi means “what name”. He wants your name.',
            },
            { do: 'Answer with 我叫 and your name', see: 'Uncle Bao repeats your name slowly and grins: “很高兴认识你！” He is saying nice to meet you.' },
            {
              do: 'He asks 你是学生吗？',
              ask: 'You are not a student. How do you answer?',
              replies: ['Bú shì', 'Shì', 'Ma'],
              right: 0,
              why: 'To say no, repeat the verb with 不: bú shì. Bù becomes bú before the fourth tone in shì.',
            },
            {
              do: 'He asks 你是美国人吗？',
              ask: 'You are American. What do you say?',
              replies: ['Shì, wǒ shì Měiguó rén', 'Bú shì, nǐ shì', 'Wǒ jiào Měiguó'],
              right: 0,
              why: 'Shì means yes by repeating the verb. “Wǒ shì Měiguó rén” means I am American, literally “America person”.',
            },
            { do: 'Wave goodbye', see: 'Uncle Bao hands you an apple. “不客气！” he laughs, before you can thank him.' },
          ],
          record: 'Write your own self-introduction in three sentences, in pinyin.',
          after: 'That is a real first conversation in Mandarin. You have done it with the right tones.',
        },
      },
      { say: 'Two kinds of no: bù is “not” before a verb, as in bú shì. Méi is “did not have”. CHIN 102 brings méi, with yǒu.' },
      { say: 'You can say where you are from the same way. Měiguó rén is American. Zhōngguó rén is Chinese. Rén means person.' },
      { phrase: { text: '我是美国人。', say: 'Wǒ shì Měiguó rén · wuh shrr may-gwoh run', means: 'I am American' } },
      { speak: { text: '你是老师吗？', say: 'Nǐ shì lǎoshī ma? · nee shrr low-shrr mah', means: 'Are you a teacher?' } },
      {
        check: {
          ask: 'How do you turn “Tā shì xuésheng” (She is a student) into a yes-or-no question?',
          replies: ['Put ma at the end', 'Put ma at the beginning', 'Swap tā and shì', 'Add bù before shì'],
          right: 0,
          why: 'Statement plus ma is a question: Tā shì xuésheng ma? The word order never changes.',
        },
      },
      {
        check: {
          ask: 'Someone asks Nǐ shì lǎoshī ma? and you are not a teacher. What do you say?',
          replies: ['Bù shì', 'Bú shì', 'Ma', 'Shì ma'],
          right: 1,
          why: 'Bú shì: 不 turns into bú before the fourth tone of shì.',
        },
      },
      { translate: { ask: 'Type in pinyin: I am a student.', accept: ['Wǒ shì xuésheng.', 'wǒ shì xuésheng', 'wo shi xuesheng', 'wo3 shi4 xue2sheng', '我是学生'], hint: 'wǒ shì + student' } },
      { translate: { ask: 'Type in pinyin: Are you a teacher? (use ma)', accept: ['Nǐ shì lǎoshī ma?', 'nǐ shì lǎoshī ma', 'ni shi laoshi ma', 'ni3 shi4 lao3shi1 ma', '你是老师吗'], hint: 'nǐ shì … ma' } },
      { listen: { text: '你叫什么名字？', ask: 'What did she ask?', replies: ['Where are you?', 'What is your name?', 'Are you a student?'], right: 1, why: 'Nǐ jiào shénme míngzi? asks for your name, with jiào, “to be called”.' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you make a yes-or-no question in Mandarin, and how you answer one.',
          look: ['ma', 'end', 'shì', 'bú shì', 'verb'],
          model: 'You add ma at the end of a statement. To answer, repeat the verb: shì for yes, bú shì for no.',
        },
      },
      { say: 'That is the end of CHIN 101. Next, CHIN 102 gives you the characters, and you will write your own name for the first time.' },
    ],
    recap: [
      'Wǒ shì … means I am …. The verb shì never changes for I, you or he.',
      'Wǒ jiào … gives your name; ask Nǐ jiào shénme míngzi?',
      'Add ma to the end of a statement to ask a yes-or-no question. Answer with shì or bú shì.',
      'Hěn goes before hǎo: Wǒ hěn hǎo. Měiguó rén is American.',
    ],
    words: [
      { term: '我 (wǒ)', means: 'I, me', say: 'wuh (low)' },
      { term: '你 (nǐ)', means: 'you', say: 'nee' },
      { term: '他 / 她 (tā)', means: 'he / she', say: 'tah' },
      { term: '是 (shì)', means: 'to be (am, is, are)', say: 'shrr' },
      { term: '叫 (jiào)', means: 'to be called', say: 'jyow' },
      { term: '吗 (ma)', means: 'question word for yes-or-no', say: 'mah (light)' },
      { term: '学生 (xuésheng)', means: 'student', say: 'shweh-shung' },
      { term: '老师 (lǎoshī)', means: 'teacher', say: 'low-shrr' },
      { term: '美国人 (Měiguó rén)', means: 'American (person)', say: 'may-gwoh run' },
      { term: '名字 (míngzi)', means: 'name', say: 'meeng-dzuh' },
      { term: '很 (hěn)', means: 'very', say: 'hun (low)' },
    ],
    homework: {
      deed: 'Introduce yourself in Mandarin, aloud, to a real person',
      how: 'Write four sentences in pinyin: Nǐ hǎo! Wǒ jiào (your name). Wǒ shì (your country) rén. Hěn gāoxìng rènshi nǐ. Say them aloud to a friend, a tutor or a language app, or record them as a voice message. Ask one Nǐ … ma? question back.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chin101-5',
    title: 'Tone pairs: the sixteen two-syllable combinations',
    minutes: 12,
    goals: [
      'Say any two-syllable word with the right tone on each syllable',
      'Say a third tone before another tone as a low, flat half-dip',
      'Catch the tone-pair mistakes that learners make most often',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned single tones. Real words have two syllables, so now we practice tones side by side.',
        board: {
          title: 'Practice · Tone pairs',
          lines: [
            'Most Mandarin words have two syllables',
            'Four tones × four tones = sixteen pairs',
            'Learn each pair as one little tune',
            'Say it smoothly, with no gap in the middle',
          ],
        },
      },
      { say: 'Think of a pair as a tune with two notes. Mā and má are not two separate words when they sit in one word. They are one melody.' },
      { say: 'Why does this matter? Listeners do not hear two syllables. They hear one tune, and they match that tune to a word they know.' },
      {
        say: 'We start with pairs that begin on a high, level first tone. Hold the first note steady, then do the second tone cleanly.',
        board: {
          title: 'First tone first',
          lines: [
            '1+1  今天 jīntiān — today',
            '1+2  中国 Zhōngguó — China',
            '1+3  机场 jīchǎng — airport',
            '1+4  工作 gōngzuò — work',
          ],
        },
      },
      { phrase: { text: '今天', say: 'jīntiān · jeen-tyen (high, then high)', means: 'today' } },
      { phrase: { text: '机场', say: 'jīchǎng · jee-chahng (high, then low)', means: 'airport' } },
      { say: 'The first syllable does not need to be loud, only steady. Hold it level, and the second tone has room to show.' },
      {
        say: 'A rising first syllable climbs from the middle. Let it rise all the way. The most common slip is letting it sag before the second syllable.',
        board: {
          title: 'Rising first',
          lines: [
            '2+1  明天 míngtiān — tomorrow',
            '2+2  学习 xuéxí — to study',
            '2+3  牛奶 niúnǎi — milk',
            '2+4  学校 xuéxiào — school',
          ],
        },
      },
      { phrase: { text: '学校', say: 'xuéxiào · shweh-shyow (rising, then falling)', means: 'school' } },
      { speak: { text: '明天', say: 'míngtiān · meeng-tyen (rising, then high)', means: 'tomorrow' } },
      { say: 'Practice it slowly. Say xué, then xiào, then both together with no gap. Speed comes by itself later.' },
      {
        say: 'Before any other tone, a third tone drops low and stops. It does not rise at the end. Linguists call that the half-third.',
        board: {
          title: 'Third tone first',
          lines: [
            '3+1  老师 lǎoshī — teacher',
            '3+2  美国 Měiguó — the United States',
            '3+3  你好 nǐ hǎo — said ní hǎo',
            '3+4  请问 qǐngwèn — excuse me (may I ask)',
          ],
        },
      },
      { speak: { text: '老师', say: 'lǎoshī · low-shrr (low and flat, then high)', means: 'teacher' } },
      { phrase: { text: '请问', say: 'qǐngwèn · cheeng-wun (low, then falling)', means: 'excuse me; may I ask' } },
      { say: 'The 3+3 pair is the tone change from unit one. You have already said it every time you said nǐ hǎo.' },
      {
        say: 'Fourth tone first: fall firmly. When a fall comes before another fall, as in zàijiàn, make the first one a little shorter.',
        board: {
          title: 'Falling first',
          lines: [
            '4+1  上班 shàngbān — go to work',
            '4+2  大学 dàxué — university',
            '4+3  汉语 Hànyǔ — the Chinese language',
            '4+4  再见 zàijiàn — goodbye',
          ],
        },
      },
      { speak: { text: '再见', say: 'zàijiàn · dzigh-jyen (a short fall, then a full fall)', means: 'goodbye' } },
      { say: 'Fourth tone first can sound harsh when learners overdo it. A firm, short fall is enough.' },
      {
        lab: {
          title: 'Matching pairs to their tunes',
          at: 0,
          intro: 'Come to the demonstration table. The colored lines are laid out in pairs now. We will hum each pair along its two lines.',
          steps: [
            { do: 'Hum míngtiān along the two lines', see: 'Your voice rises from the middle, then steps up to a high, level note. Up, then flat: two shapes in one tune.' },
            {
              do: 'Hum lǎoshī along the two lines',
              ask: 'Which tune is lǎoshī?',
              replies: ['High, then rising', 'Low and flat, then high and level', 'Falling, then falling'],
              right: 1,
              why: 'Lǎo is a half-third: low, and it stops. Shī is high and level. If your lǎo rises, you have said a different tune.',
            },
            { do: 'Say Měiguó with a half-third on Měi', see: 'Měi drops low and stays there. Then guó rises from the middle. A low note, then a climb.' },
            {
              do: 'Say xuéxiào and listen to the shapes',
              ask: 'Which tune is xuéxiào?',
              replies: ['Rise, then fall', 'Fall, then rise', 'Level, then level'],
              right: 0,
              why: 'Xué rises and xiào falls. Rising first, then falling.',
            },
          ],
          record: 'In your own words: draw the tune of one pair for each of the four starting tones.',
          after: 'Tunes are easier to remember than rules. Hum a pair whenever you see it.',
        },
      },
      {
        check: {
          ask: 'You hear a word that rises, then stays high and level. Which pair is it?',
          replies: ['Tone 4 + tone 1, shàngbān', 'Tone 2 + tone 1, míngtiān', 'Tone 1 + tone 2, Zhōngguó', 'Tone 3 + tone 1, lǎoshī'],
          right: 1,
          why: 'Rising first, then level is tone 2 + tone 1: míngtiān. Zhōngguó goes the other way, and lǎoshī starts low.',
        },
      },
      {
        check: {
          ask: 'A learner says lǎoshī with a big rise on lǎo, like ní. What should lǎo do?',
          replies: ['Fall sharply', 'Stay low and stop, a half-third', 'Stay high and level', 'Rise from the middle'],
          right: 1,
          why: 'Before a first, second or fourth tone, a third tone stays low and does not lift. Lifting it makes a different word shape.',
        },
      },
      {
        check: {
          ask: 'Which word has a falling tone on both syllables?',
          replies: ['Zhōngguó', 'Měiguó', 'zàijiàn', 'xuéxí'],
          right: 2,
          why: 'Zài and jiàn both carry the fourth tone mark. Zhōngguó is high then rising, and xuéxí rises twice.',
        },
      },
      { say: 'Three mistakes to watch for. A flat third tone. A third tone lifted every time. And a weak second syllable after a strong first one.' },
      { translate: { ask: 'Type the pinyin for “tomorrow”, with tone marks or tone numbers.', accept: ['míngtiān', 'míng tiān', 'ming2tian1', 'ming2 tian1'], lenient: false, hint: 'ming (rising) + tian (high, level)' } },
      { translate: { ask: 'Type the pinyin for “teacher”, with tone marks or tone numbers.', accept: ['lǎoshī', 'lǎo shī', 'lao3shi1', 'lao3 shi1'], lenient: false, hint: 'lao (low) + shi (high, level)' } },
      { listen: { text: '上班', ask: 'Which pair did you hear?', replies: ['Falling, then high and level', 'Rising, then falling', 'Low, then rising'], right: 0, why: 'Shàngbān: a fall from the top, then a high, level note. It means to go to work.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Pick one word for each starting tone and write its tune in your own words.', example: 'Lǎoshī: low and flat, then high and level.' } },
      { say: 'Sixteen pairs sounds like a lot. But you will meet the same tunes in thousands of words, and each one you learn pays you back many times.' },
    ],
    recap: [
      'A two-syllable word is one tune: the first tone sets up the second, and there is no gap between them.',
      'Before a first, second or fourth tone, a third tone stays low and stops: lǎoshī, Měiguó, qǐngwèn.',
      'A rising tone must really rise and a falling tone must really fall, even when another tone follows.',
      'Learn pairs as shapes you can hum: míngtiān is up then flat, lǎoshī is low then high.',
    ],
    words: [
      { term: '今天 (jīntiān)', means: 'today', say: 'jeen-tyen' },
      { term: '明天 (míngtiān)', means: 'tomorrow', say: 'meeng-tyen' },
      { term: '机场 (jīchǎng)', means: 'airport', say: 'jee-chahng' },
      { term: '工作 (gōngzuò)', means: 'work; to work', say: 'goong-dzwoh' },
      { term: '学习 (xuéxí)', means: 'to study', say: 'shweh-shee' },
      { term: '学校 (xuéxiào)', means: 'school', say: 'shweh-shyow' },
      { term: '牛奶 (niúnǎi)', means: 'milk', say: 'nyoh-nigh' },
      { term: '请问 (qǐngwèn)', means: 'excuse me; may I ask', say: 'cheeng-wun' },
      { term: '大学 (dàxué)', means: 'university', say: 'dah-shweh' },
      { term: '汉语 (Hànyǔ)', means: 'the Chinese language', say: 'hahn-yew' },
    ],
    homework: {
      deed: 'Record eight tone-pair words and check them against a native recording',
      how: '1. Pick eight words from today’s list, two for each starting tone. 2. Say each twice and record yourself on your phone. 3. Look each word up in a dictionary that plays audio, or on Forvo, and listen to a native speaker. 4. Play your recording back and mark each word: matched, or off. Keep the page with your marks.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chin101-6',
    title: 'Pinyin dictation: hear it, write it, check it',
    minutes: 13,
    goals: [
      'Write a syllable you hear in pinyin: initial, final, then tone',
      'Tell apart the five pairs of sounds learners confuse most',
      'Check your own spelling with a short checklist',
    ],
    steps: [
      {
        say: 'Dictation is how you prove to yourself that you really hear Mandarin. Someone says a syllable, and you write it in pinyin.',
        board: {
          title: 'Practice · Pinyin dictation',
          lines: [
            'Hear a syllable, write it, then check it',
            'Write in order: initial, final, tone',
            'Most mistakes come from five mix-ups',
            'A checklist finds them for you',
          ],
        },
      },
      {
        say: 'Here are the five mix-ups. Every one is a pair you already know from unit one, now in real words.',
        board: {
          title: 'The five mix-ups',
          lines: [
            'x / sh    xī 西 west · shī 师 master (lǎoshī)',
            'q / ch    qī 七 seven · chī 吃 eat',
            '-n / -ng  xìn 信 letter · xìng 姓 surname',
            'u / ü     lù 路 road · lǜ 绿 green',
            'b/p, d/t, g/k   bǎo 饱 full · pǎo 跑 run',
          ],
        },
      },
      { say: 'Start with x and sh. Xī keeps the tongue flat and the lips spread, like a smile. Shī curls the tongue back. Same vowel, different mouth.' },
      { phrase: { text: '姓', say: 'xìng · sheeng (flat tongue, ends in the nose sound ng)', means: 'surname; to be surnamed' } },
      { phrase: { text: '信', say: 'xìn · sheen (flat tongue, ends in n)', means: 'letter; to trust' } },
      { say: 'Qī and chī are the same trap. Say qī with the tongue tip behind your lower teeth, and chī with it curled up and back.' },
      { say: 'Final -n ends with the tongue tip on the ridge behind your top teeth. Final -ng ends at the back of the mouth. Try xìn, then xìng.' },
      { phrase: { text: '绿', say: 'lǜ · lyew (round your lips)', means: 'green' } },
      { phrase: { text: '路', say: 'lù · loo', means: 'road; way' } },
      { say: 'Say lǜ with the tongue forward, as for “ee”, and the lips rounded. Say lù with the tongue pulled back. Only the tongue differs.' },
      { say: 'Bǎo and pǎo are the paper test again. Hold a hand in front of your mouth. Pǎo pushes a puff of air at it, and bǎo hardly moves it.' },
      {
        say: 'Now the order. Always write the initial first, then the final, then the tone. The tone mark goes on last, once you know the vowels.',
        board: {
          title: 'The dictation checklist',
          lines: [
            '1 Initial: puffed or not? flat or curled?',
            '2 Final: n or ng? u or ü?',
            '3 Tone: the shape, then the mark',
            '4 Read it back aloud: does it match what you heard?',
          ],
        },
      },
      {
        lab: {
          title: 'Dictation at the brush desk',
          at: 1,
          intro: 'Come to the brush desk. I will say a syllable. You write it on the paper in pinyin, and we check it with the checklist.',
          steps: [
            {
              do: 'Hear a puff of air, then write the initial',
              ask: 'You hear a puff before the vowel in pǎo. Which initial is it?',
              replies: ['b', 'p'],
              right: 1,
              why: 'A puff of air means p. Bǎo, with b, has no puff. The strip of paper would have jumped for pǎo.',
            },
            {
              do: 'Hear the end of xìng and write the final',
              ask: 'The word ends with the nose sound at the back of the mouth. Which final?',
              replies: ['-in', '-ing', '-ian'],
              right: 1,
              why: '-ing ends at the back of the mouth. -in ends with the tongue tip up. So xìng, not xìn.',
            },
            { do: 'Add the tone mark to xìng', see: 'There is one vowel, i, and it takes the mark. The dot is dropped: ì. You write xìng.' },
            { do: 'Add the tone mark to lǜ', see: 'The only vowel is ü. It takes the mark and keeps its two dots: ǜ. After l the dots stay, so lǜ is not lù.' },
          ],
          record: 'Write the checklist in your own words, and one word you want to check against it.',
          after: 'Run the four checks every time. In a week it will take you two seconds.',
        },
      },
      {
        say: 'Two spelling slips to avoid. After j, q and x, ü is written as plain u: you write qù, not qǜ. And an apostrophe splits syllables: Xī’ān is not xiān.',
        board: {
          title: 'Spelling slips',
          lines: [
            'ju qu xu are really jü qü xü: no dots',
            'But lǜ and nǚ keep their dots',
            'Xī’ān 西安 — the city; two syllables',
            'xiān 先 — first; one syllable',
          ],
        },
      },
      { speak: { text: '西安', say: 'Xī’ān · shee-ahn (a break in the middle)', means: 'Xi’an (a city)' } },
      { speak: { text: '吃', say: 'chī · chrr (curled tongue)', means: 'to eat' } },
      { speak: { text: '饱', say: 'bǎo · bow, like “now” (no puff, low tone)', means: 'full (after eating)' } },
      { say: 'When you check your work, do not only look. Say the word aloud, because your mouth will catch what your eyes pass over.' },
      { say: 'A good habit: do ten syllables, then check ten. Do not check after each one, or you stop hearing and start guessing.' },
      {
        check: {
          ask: 'You hear a word that means “surname”. It ends in -ng and falls. Which spelling?',
          replies: ['xìn', 'xīn', 'xìng', 'xíng'],
          right: 2,
          why: 'Xìng has the nose sound -ng and the falling mark. Xìn has no g, xīn is level, and xíng rises.',
        },
      },
      {
        check: {
          ask: 'You hear lǜ, “green”. Which is the correct spelling?',
          replies: ['lù', 'lǜ', 'luǜ', 'lǘ'],
          right: 1,
          why: 'Lǜ keeps the dots over ü after l, and the mark goes on top. Lù is road. Lǘ is a donkey, with a rising tone.',
        },
      },
      {
        check: {
          ask: 'You want 信 (xìn, “letter”) but you type xing, and the keyboard offers 星, 姓 and 行 but not 信. What went wrong?',
          replies: ['You added -g: that is the syllable xìng, not xìn', 'The keyboard is broken', 'You forgot the tone mark', 'You must type capital letters'],
          right: 0,
          why: 'A keyboard offers characters for the exact syllable you type, and -ng is not -n. Tones are not typed, so the missing mark is not the cause. A wrong spelling shows up at once.',
        },
      },
      { say: 'Keep a list of your misses. After a week you will see you repeat two or three, and those are your targets.' },
      { translate: { ask: 'Type the pinyin for “surname”, with the tone mark or number.', accept: ['xìng', 'xing4', 'xing 4'], lenient: false, hint: 'x, then ing, falling tone' } },
      { translate: { ask: 'Type the pinyin for “green”, with the tone mark or number (v is fine for ü).', accept: ['lǜ', 'lü4', 'lv4', 'lü 4', 'lv 4'], lenient: false, hint: 'l + ü, falling tone' } },
      { listen: { text: '跑', ask: 'Which word did you hear?', replies: ['pǎo, to run (puffed)', 'bǎo, full (not puffed)'], right: 0, why: 'There was a puff of air before the vowel: p. Pǎo means to run. Bǎo means full.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Write the dictation checklist in your own words, and name the mix-up that you think is hardest for you.', example: 'Initial, final, tone, then read it back. Hardest for me: x and sh.' } },
      { say: 'Now you can fix your own spelling. That matters, because a pinyin keyboard and a dictionary both look up exactly the syllable you spell.' },
    ],
    recap: [
      'Write a syllable in order: initial, final, then the tone mark.',
      'The five common mix-ups are x/sh, q/ch, -n/-ng, u/ü, and the puffed pairs b/p, d/t, g/k.',
      'After j, q, x the ü is written u (qù). After l and n it keeps its dots (lǜ, nǚ).',
      'An apostrophe keeps syllables apart: Xī’ān has two, xiān has one.',
    ],
    words: [
      { term: '姓 (xìng)', means: 'surname; to be surnamed', say: 'sheeng' },
      { term: '信 (xìn)', means: 'letter; to trust', say: 'sheen' },
      { term: '星 (xīng)', means: 'star', say: 'sheeng' },
      { term: '新 (xīn)', means: 'new', say: 'sheen' },
      { term: '绿 (lǜ)', means: 'green', say: 'lyew' },
      { term: '路 (lù)', means: 'road; way', say: 'loo' },
      { term: '饱 (bǎo)', means: 'full (after eating)', say: 'bow (like “now”)' },
      { term: '跑 (pǎo)', means: 'to run', say: 'pow' },
      { term: '西安 (Xī’ān)', means: 'Xi’an, a city', say: 'shee-ahn' },
      { term: '先 (xiān)', means: 'first', say: 'shyen' },
    ],
    homework: {
      deed: 'Take a pinyin dictation from your own recording and mark it',
      how: '1. Choose ten syllables from the five mix-up pairs and say them in a mixed-up order, recording yourself. 2. Wait an hour. 3. Play the recording and write each syllable in pinyin with its tone mark. 4. Check against your list, circle each miss, and write which mix-up it was. Keep the marked page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chin101-7',
    title: 'Tone changes in real sentences: bù, yī and thirds',
    minutes: 12,
    goals: [
      'Choose bù or bú before any word',
      'Choose yī, yí or yì before any tone',
      'Read a sentence aloud with every tone change in place',
    ],
    steps: [
      {
        say: 'In unit one you met three tone changes. Now you will use them in whole sentences, which is where they matter.',
        board: {
          title: 'Practice · Tone changes',
          lines: [
            'Three changes: two thirds, 不, and 一',
            'The page keeps the original mark',
            'Your voice follows the rule',
            'Look at the NEXT tone before you speak',
          ],
        },
      },
      {
        say: 'First, 不. It is bù, but it turns into bú before a fourth tone. Before first, second or third tones it stays bù.',
        board: {
          title: '不: bù or bú?',
          lines: [
            'Before a 4th tone → bú:  bú shì, bú duì',
            'Before a 1st → bù:  bù hē (not drink)',
            'Before a 2nd → bù:  bù lái (not come)',
            'Before a 3rd → bù:  bù hǎo (not good)',
          ],
        },
      },
      { phrase: { text: '不是', say: 'bú shì · boo shrr (bú because shì falls)', means: 'is not; no' } },
      { phrase: { text: '不好', say: 'bù hǎo · boo how (stays bù before a third tone)', means: 'not good' } },
      { say: 'Why do these changes exist? Two falls or two dips in a row are hard to say. The change makes the sentence flow.' },
      {
        say: 'Next, 一. It is yī when it stands alone, or ends a word, or counts. Before a fourth tone it is yí. Before first, second or third tones it is yì.',
        board: {
          title: '一: yī, yí or yì?',
          lines: [
            'Alone, counting, or ordinal: yī, dì-yī',
            'Before a 4th tone → yí:  yíxià, yíyàng',
            'Before a 1st, 2nd or 3rd → yì:',
            'yì tiān (one day), yì nián (one year)',
            'yìqǐ 一起 — together',
          ],
        },
      },
      { phrase: { text: '一起', say: 'yìqǐ · ee-chee (yì before a third tone)', means: 'together' } },
      { say: 'One stays yī in numbers and dates, as in yī, èr, sān, and in dì-yī, “first”. Only before another tone does it change.' },
      { phrase: { text: '请等一下', say: 'Qǐng děng yíxià · cheeng dung ee-shyah', means: 'Please wait a moment' } },
      {
        say: 'Look closely at qǐng děng yíxià. Qǐng and děng are two thirds, so qǐng rises. And yī turns to yí because xià falls. Two changes in one sentence.',
        board: {
          title: 'What the page shows, what you say',
          lines: [
            'Page:  不是 bú shì   (the change is written)',
            'Page:  一下 yíxià    (the change is written)',
            'Page:  你好 nǐ hǎo   (two thirds: NOT written)',
            'Said:  ní hǎo, qíng děng yíxià',
          ],
        },
      },
      { speak: { text: '请等一下。', say: 'Qíng děng yíxià · cheeng dung ee-shyah', means: 'Please wait a moment' } },
      { say: 'Watch for 不 inside a word like duìbuqǐ. There it is light and neutral, so you have no change to make.' },
      {
        say: 'Last, two thirds in a row inside one word. Kěyǐ, meaning “can”, is said kéyǐ. Shuǐguǒ, meaning fruit, is said shuíguǒ. The first one rises.',
        board: {
          title: 'Two thirds in a word',
          lines: [
            '可以 kěyǐ → kéyǐ — can, may',
            '水果 shuǐguǒ → shuíguǒ — fruit',
            'Only the first third rises',
            'Three in a row: often the first two rise',
          ],
        },
      },
      { speak: { text: '水果', say: 'shuíguǒ · shway-gwoh (first one rises)', means: 'fruit' } },
      { say: 'If you stumble on a sentence, say it slowly and mark each syllable. Marks first, speed later.' },
      { speak: { text: '我们一起吃。', say: 'Wǒmen yìqǐ chī · wuh-men ee-chee chrr', means: 'We eat together' } },
      { say: 'Try one chain yourself. Wǒ bù hē chá: bù stays bù before hē, a first tone. Wǒmen yìqǐ hē chá: yìqǐ, then hē.' },
      {
        say: 'Here is a method for reading any sentence. Circle every 不 and 一. Look at the tone that follows. Mark every pair of thirds. Then read it slowly.',
      },
      {
        check: {
          ask: 'A dictionary lists 不 as bù. How do you say 不对, “not right”?',
          replies: ['bǔ duì', 'bù duì', 'bù dùi', 'bú duì'],
          right: 3,
          why: 'Duì is fourth tone, so bù becomes bú, and pinyin writes the change: bú duì. Your voice rises on bú.',
        },
      },
      {
        check: {
          ask: 'Which form of 一 goes in 一起, “together”? Qǐ is third tone.',
          replies: ['yī', 'yí', 'yì', 'yǐ'],
          right: 2,
          why: 'Before a first, second or third tone, one is yì. Yí is only before a fourth tone.',
        },
      },
      {
        check: {
          ask: 'How is 水果 shuǐguǒ really said?',
          replies: ['Both syllables dip low', 'The first rises: shuí guǒ', 'The first falls: shuì guǒ', 'Both rise'],
          right: 1,
          why: 'Two thirds in a row: the first becomes a rising tone. It sounds like shuí guǒ.',
        },
      },
      { translate: { ask: 'Type the pinyin for “not good”, with tone marks or numbers (use the written tones).', accept: ['bù hǎo', 'bùhǎo', 'bu4 hao3', 'bu4hao3'], lenient: false, hint: 'bu + hao (low tone)' } },
      { translate: { ask: 'Type the pinyin for “together”.', accept: ['yìqǐ', 'yì qǐ', 'yiqi', 'yi4qi3', 'yi4 qi3'], hint: 'yi + qi (the second is low)' } },
      { listen: { text: '请等一下', ask: 'What did she ask?', replies: ['Please wait a moment', 'Please sit down', 'Please come in'], right: 0, why: 'Qǐng děng yíxià means please wait a moment. You will hear it at every front desk.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words when 不 is bú and when 一 is yí, with an example each.',
          look: ['fourth', 'bú', 'yí', 'bù', 'yì'],
          model: 'Before a fourth tone, 不 is bú (bú shì) and 一 is yí (yíxià). Before any other tone 不 stays bù (bù hǎo), and 一 is yì (yìqǐ).',
        },
      },
      { say: 'These changes are the same in every conversation. After a week of reading aloud, you will stop thinking about them.' },
    ],
    recap: [
      '不 is bú before a fourth tone (bú shì) and bù before any other (bù hǎo, bù hē, bù lái).',
      '一 is yí before a fourth tone (yíxià), yì before the others (yìqǐ, yì tiān), and yī alone or when counting.',
      'Two thirds in a row: the first rises. Kěyǐ is said kéyǐ, and shuǐguǒ is said shuíguǒ.',
      'To read a sentence: circle 不 and 一, check the tone after them, mark thirds, then say it slowly.',
    ],
    words: [
      { term: '不是 (bú shì)', means: 'is not; no', say: 'boo shrr' },
      { term: '不好 (bù hǎo)', means: 'not good', say: 'boo how' },
      { term: '不对 (bú duì)', means: 'not right; wrong', say: 'boo dway' },
      { term: '一起 (yìqǐ)', means: 'together', say: 'ee-chee' },
      { term: '一下 (yíxià)', means: 'a moment; a little', say: 'ee-shyah' },
      { term: '一样 (yíyàng)', means: 'the same', say: 'ee-yahng' },
      { term: '等 (děng)', means: 'to wait', say: 'dung' },
      { term: '喝 (hē)', means: 'to drink', say: 'huh' },
      { term: '水果 (shuǐguǒ)', means: 'fruit', say: 'shway-gwoh' },
      { term: '可以 (kěyǐ)', means: 'can; may', say: 'kuh-ee' },
    ],
    homework: {
      deed: 'Mark the tone changes in ten sentences and read them aloud',
      how: '1. Write ten short sentences in pinyin from lessons three to seven, such as Qǐng děng yíxià and Nǐ bú shì lǎoshī ma. 2. Above each 不, 一 and pair of thirds, write the tone you will really say, in a different color. 3. Read the ten aloud slowly and record yourself once. Keep the marked page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chin101-8',
    title: 'Sentence practice: shì, bú shì, yě and ma',
    minutes: 13,
    goals: [
      'Make statements, negatives and yes-or-no questions with shì',
      'Place yě (also) and bù in the right spot',
      'Spot and fix the sentence mistakes beginners make most',
    ],
    steps: [
      {
        say: 'Unit one gave you the frame: A shì B. Now we stretch it to say no, say also, and ask and answer questions about other people.',
        board: {
          title: 'Practice · One frame, four jobs',
          lines: [
            'Statement:  Wǒ shì xuésheng.',
            'Negative:   Wǒ bú shì lǎoshī.',
            'Question:   Nǐ shì xuésheng ma?',
            'Also:       Wǒ yě shì xuésheng.',
          ],
        },
      },
      {
        say: 'The negative puts bù right before shì. Because shì is a fourth tone, bù turns into bú. Wǒ bú shì lǎoshī: I am not a teacher.',
      },
      { phrase: { text: '我不是老师。', say: 'Wǒ bú shì lǎoshī · wuh boo shrr low-shrr', means: 'I am not a teacher' } },
      { say: 'Put them together: Tā bú shì yīshēng, tā shì lǎoshī. She is not a doctor, she is a teacher.' },
      {
        say: 'To answer a yes-or-no question, you can repeat the verb. Is that a student? Shì. No? Bú shì. There is no word for yes or no on its own.',
        board: {
          title: 'Answering: repeat the verb',
          lines: [
            'Nǐ shì xuésheng ma?',
            'Shì, wǒ shì xuésheng.     (Yes.)',
            'Bú shì, wǒ shì lǎoshī.    (No.)',
            'Say the true sentence after it',
          ],
        },
      },
      { phrase: { text: '你是医生吗？', say: 'Nǐ shì yīshēng ma? · nee shrr ee-shung mah', means: 'Are you a doctor?' } },
      { say: 'Nothing changes for he, she or they. Shì stays shì: wǒ shì, tā shì, tāmen shì. Verbs in Mandarin never change form.' },
      {
        say: 'Now yě, “also”. It goes straight before the verb: Wǒ yě shì xuésheng. With a negative, yě comes first: Wǒ yě bú shì lǎoshī.',
        board: {
          title: 'Where yě goes',
          lines: [
            'Wǒ yě shì xuésheng.     I am also a student.',
            'Tā yě shì Zhōngguó rén.   She is also Chinese.',
            'Wǒ yě bú shì lǎoshī.    I am not a teacher either.',
            'Order: who + yě + (bù) + shì + what',
          ],
        },
      },
      { phrase: { text: '她也是学生。', say: 'Tā yě shì xuésheng · tah yeh shrr shweh-shung', means: 'She is also a student' } },
      { phrase: { text: '他们是朋友。', say: 'Tāmen shì péngyou · tah-men shrr pung-yoh', means: 'They are friends' } },
      { say: 'Mind your tones as you go. Bú shì is rising then falling. And yě is third tone, so before shì it stays low and stops.' },
      {
        say: 'Now the mistakes. The biggest one: shì links two nouns. It does not go before a plain describing word. Say wǒ hěn hǎo, never wǒ shì hěn hǎo.',
        board: {
          title: 'Four mistakes to catch',
          lines: [
            'No:  Wǒ shì hěn hǎo.   Yes: Wǒ hěn hǎo.',
            'No:  Wǒ shì yě xuésheng.   Yes: Wǒ yě shì xuésheng.',
            'No:  Wǒ bù lǎoshī.   Yes: Wǒ bú shì lǎoshī.',
            'No:  Nǐ jiào shénme míngzi ma?   Yes: no ma here',
          ],
        },
      },
      { say: 'A question that already has a question word, like shénme, does not also take ma. Ma only turns a plain statement into a yes-or-no question.' },
      { say: 'Here is a self-check for any sentence you write. Who is the subject? What is the verb? Is there a stray word? Three questions catch most mistakes.' },
      {
        lab: {
          title: 'Uncle Bao’s questions',
          at: 2,
          intro: 'Come to the market stall. Uncle Bao is curious about everyone. Answer his questions with the sentences you practiced.',
          steps: [
            {
              do: 'Uncle Bao asks: 你是学生吗？',
              ask: 'You are a student. What do you answer?',
              replies: ['Shì, wǒ shì xuésheng', 'Wǒ hěn hǎo', 'Bú kèqi'],
              right: 0,
              why: 'He asked if you are a student, so you repeat the verb: Shì, and add the sentence. Wǒ hěn hǎo answers how are you.',
            },
            {
              do: 'He asks: 你是老师吗？',
              ask: 'You are not a teacher. What is the best answer?',
              replies: ['Bù shì lǎoshī', 'Bú shì, wǒ shì xuésheng', 'Wǒ bù lǎoshī'],
              right: 1,
              why: 'Say bú shì, with the change, then the true sentence. Wǒ bù lǎoshī leaves out shì, and bù shì has the wrong tone.',
            },
            {
              do: 'A friend joins you. He asks: 她也是学生吗？',
              ask: 'She is a student too. What do you say?',
              replies: ['Shì, tā yě shì xuésheng', 'Shì, wǒ yě shì xuésheng', 'Bú shì, tā shì lǎoshī'],
              right: 0,
              why: 'He asked about her, so the sentence is about tā: Tā yě shì xuésheng. Wǒ would be about you.',
            },
            { do: 'Uncle Bao laughs and waves you on', see: 'He calls after you: 你们都是好学生！ Nǐmen dōu shì hǎo xuésheng! “You are all good students.” You can already follow most of it.' },
          ],
          record: 'Write one question and its two answers (yes and no), using the frame.',
          after: 'Repeat the verb, then say the true sentence. That one habit will carry you a long way.',
        },
      },
      { speak: { text: '我也是学生。', say: 'Wǒ yě shì xuésheng · wuh yeh shrr shweh-shung', means: 'I am also a student' } },
      { speak: { text: '你是美国人吗？', say: 'Nǐ shì Měiguó rén ma? · nee shrr may-gwoh run mah', means: 'Are you American?' } },
      { speak: { text: '不是，我是中国人。', say: 'Bú shì, wǒ shì Zhōngguó rén · boo shrr, wuh shrr joong-gwoh run', means: 'No, I am Chinese' } },
      {
        check: {
          ask: 'Which sentence is wrong?',
          replies: ['Wǒ shì xuésheng', 'Wǒ shì hěn hǎo', 'Nǐ shì lǎoshī ma?', 'Tā bú shì yīshēng'],
          right: 1,
          why: 'Shì does not go before hěn hǎo. For “I am well”, say wǒ hěn hǎo, with no shì.',
        },
      },
      {
        check: {
          ask: 'Which sentence puts yě in the right place for “I am also a student”?',
          replies: ['Wǒ shì yě xuésheng', 'Yě wǒ shì xuésheng', 'Wǒ yě shì xuésheng', 'Wǒ shì xuésheng yě'],
          right: 2,
          why: 'Yě goes before the verb: wǒ yě shì xuésheng. It never goes after the noun or before the subject.',
        },
      },
      {
        check: {
          ask: 'Someone asks Nǐ shì lǎoshī ma? and you are a teacher. What is the shortest correct answer?',
          replies: ['Ma', 'Hǎo', 'Shì', 'Shì ma'],
          right: 2,
          why: 'You repeat the verb: Shì. There is no separate word for yes.',
        },
      },
      { say: 'When you answer aloud, keep it short. A real conversation wants Shì, not a speech.' },
      { translate: { ask: 'Type in pinyin, with tone marks or numbers: I am not a teacher.', accept: ['Wǒ bú shì lǎoshī', 'Wǒ bú shì lǎoshī.', 'wo3 bu2 shi4 lao3shi1', 'wo3 bu2 shi4 lao3 shi1', '我不是老师'], lenient: false, hint: 'Wǒ + bú + shì + lǎoshī' } },
      { translate: { ask: 'Type in pinyin: Is she a doctor?', accept: ['Tā shì yīshēng ma?', 'Tā shì yīshēng ma', '她是医生吗'], hint: 'Tā shì … ma?' } },
      { listen: { text: '她也是学生吗？', ask: 'What did she ask?', replies: ['Is she a student too?', 'Are you a student?', 'Is he a teacher?'], right: 0, why: 'Tā yě shì xuésheng ma? Tā is she, yě is also, and ma makes it a question.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: how do you turn a statement into a yes-or-no question, and how do you answer it?',
          look: ['ma', 'end', 'shì', 'bú shì', 'verb'],
          model: 'Put ma at the end of the statement. To answer, repeat the verb: shì for yes, bú shì for no, then say the true sentence.',
        },
      },
      { say: 'You can now say who you are, who you are not, and who others are. Next unit, we leave the classroom and use all of it at work.' },
    ],
    recap: [
      'Negative: put bù before shì, and it becomes bú: wǒ bú shì lǎoshī.',
      'Answer a yes-or-no question by repeating the verb: shì, or bú shì, then the true sentence.',
      'Yě goes before the verb: wǒ yě shì xuésheng. With a negative: wǒ yě bú shì lǎoshī.',
      'Shì links nouns, not describing words. And ma never joins a question word like shénme.',
    ],
    words: [
      { term: '也 (yě)', means: 'also; too', say: 'yeh' },
      { term: '不是 (bú shì)', means: 'is not', say: 'boo shrr' },
      { term: '医生 (yīshēng)', means: 'doctor', say: 'ee-shung' },
      { term: '朋友 (péngyou)', means: 'friend', say: 'pung-yoh' },
      { term: '同学 (tóngxué)', means: 'classmate', say: 'toong-shweh' },
      { term: '他们 (tāmen)', means: 'they (men or mixed)', say: 'tah-men' },
      { term: '中国人 (Zhōngguó rén)', means: 'Chinese (person)', say: 'joong-gwoh run' },
      { term: '工程师 (gōngchéngshī)', means: 'engineer', say: 'goong-chung-shrr' },
    ],
    homework: {
      deed: 'Write eight true sentences about you and people you know, then say them',
      how: '1. Write four true statements with shì or bú shì about yourself and people you know, such as Wǒ bú shì yīshēng and Tā yě shì xuésheng. 2. Turn two of them into yes-or-no questions with ma. 3. Write the yes and no answers. 4. Say all of them aloud and record once. Keep the page and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chin101-9',
    title: 'Typing Chinese: pinyin input on phones and computers',
    minutes: 12,
    goals: [
      'Type Chinese characters on a phone or computer using pinyin',
      'Choose the right characters from the keyboard’s candidates',
      'Check a message before you send it, and know when to ask a person',
    ],
    steps: [
      {
        say: 'Welcome to unit three. From now on, each lesson is one real case from work. Today: a message arrives, and you want to answer in Chinese.',
        board: {
          title: 'On the Job · Typing Chinese',
          lines: [
            'Everyone types Chinese through pinyin',
            'You type letters; the keyboard offers characters',
            'You do not type tones: context picks the word',
            'You check that the characters say what you meant',
          ],
        },
      },
      { say: 'Here is the case. A coworker, Wáng Lì, sends you a message that starts with 你好. You can reply, but you have never typed a Chinese character.' },
      { say: 'No keyboard has thousands of keys. People use a normal keyboard with an input method, a shūrùfǎ, that turns pinyin into characters.' },
      {
        say: 'First add the keyboard. It is built into every phone and computer. Look for the Simplified Chinese, Pinyin option in your keyboard settings.',
        board: {
          title: 'Typing, step by step',
          lines: [
            '1 Add the Chinese (Simplified) pinyin keyboard',
            '2 Type the letters: nihao',
            '3 Look at the row of candidates',
            '4 Tap one, or press its number (space takes the first)',
            '5 Read the characters back: 你好',
          ],
        },
      },
      { phrase: { text: '输入法', say: 'shūrùfǎ · shoo-roo-fah', means: 'input method (the keyboard that types Chinese)' } },
      { phrase: { text: '键盘', say: 'jiànpán · jyen-pahn', means: 'keyboard' } },
      { say: 'You type the letters of the syllables, with no tone marks. The keyboard knows which words are common and offers the likeliest first.' },
      {
        say: 'Three rules make typing smooth. Type whole words, not single syllables. Use v for ü on a computer. And use an apostrophe to split syllables.',
        board: {
          title: 'Three typing rules',
          lines: [
            'Whole words: shuiguo gives 水果 at once',
            'v stands for ü: lv gives 绿, nv gives 女',
            'Apostrophe splits: xi\'an = 西安, xian = 先',
            'Skip tone numbers: digits choose candidates',
          ],
        },
      },
      { phrase: { text: '手机', say: 'shǒujī · show-jee', means: 'mobile phone' } },
      { phrase: { text: '电脑', say: 'diànnǎo · dyen-now', means: 'computer' } },
      { say: 'Why does shi alone show a long row? Many words sound like shi. Type more letters, such as a whole word, and the candidates shrink.' },
      {
        say: 'Now your reply to Wáng Lì. Type each part as a short word or phrase, check the characters, and send. It is short, warm and correct.',
        board: {
          title: 'A short reply to a coworker',
          lines: [
            '王丽，你好！',
            'Wáng Lì, nǐ hǎo!',
            '很高兴认识你。谢谢！',
            'Hěn gāoxìng rènshi nǐ. Xièxie!',
            'Nice to meet you. Thank you!',
          ],
        },
      },
      { speak: { text: '王丽，你好！', say: 'Wáng Lì, ní hǎo · wahng lee, nee how (nǐ rises)', means: 'Hello, Wang Li!' } },
      {
        say: 'Chinese has two written forms. Simplified is used in mainland China and Singapore, traditional in Taiwan, Hong Kong and Macau. Match your reader.',
      },
      {
        say: 'Before you send, do one more check. The keyboard guesses, and it can guess wrong. Read the characters back, and look up any you do not know.',
        board: {
          title: 'Check before you send',
          lines: [
            'Simplified or traditional: the right one?',
            'Did the keyboard pick the word you meant?',
            'Names: type them the way the person writes them',
            'Important or sensitive? Ask a person to check',
          ],
        },
      },
      { speak: { text: '很高兴认识你。', say: 'Hěn gāoxìng rènshi nǐ · hun gow-sheeng run-shrr nee', means: 'Nice to meet you' } },
      { speak: { text: '谢谢！', say: 'Xièxie · shyeh-shyeh', means: 'Thank you' } },
      { say: 'One warning. Free online translators help with a single word, but never paste private work or customer details into a site you do not control.' },
      {
        check: {
          ask: 'You type shuiguo and 水果 is first in the row. What do you do?',
          replies: ['Retype it with tone numbers', 'Switch to English and type it', 'Delete it and try again', 'Tap it, or press space to take the first'],
          right: 3,
          why: 'The first candidate is the likeliest, and space takes it. Tone numbers are not needed, and typing the whole word got you the right answer at once.',
        },
      },
      {
        check: {
          ask: 'On a computer keyboard, which letter stands for ü, as in nv for 女?',
          replies: ['u', 'v', 'y', 'w'],
          right: 1,
          why: 'Most pinyin keyboards use v for ü, because pinyin does not use v for anything else. Lv gives 绿.',
        },
      },
      {
        check: {
          ask: 'A message from a customer is about a contract. What is the right way to answer in Chinese?',
          replies: ['Use your beginner Chinese alone and send it fast', 'Paste the contract into any free site', 'Have a fluent speaker or a professional translator check it', 'Skip the reply'],
          right: 2,
          why: 'Beginner Chinese is fine for greetings. Anything with legal, money or private details needs a person who can read it properly, and the contract should stay private.',
        },
      },
      { translate: { ask: 'Type the pinyin for “Hello, Wang Li!”', accept: ['Wáng Lì, nǐ hǎo!', 'Wáng Lì, nǐ hǎo', 'Wáng Lì nǐ hǎo', '王丽，你好'], hint: 'Wáng Lì, then nǐ hǎo' } },
      { translate: { ask: 'Type the pinyin for “keyboard”.', accept: ['jiànpán', 'jiàn pán', '键盘'], hint: 'jiàn + pán' } },
      { listen: { text: '很高兴认识你', ask: 'What did she say?', replies: ['Nice to meet you', 'Thank you', 'See you tomorrow'], right: 0, why: 'Hěn gāoxìng rènshi nǐ is the usual way to say nice to meet you. You learned it in unit one.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Write your own checklist: three things to check before you send a message in Chinese.', example: 'Right characters, right word, and a person checks anything important.' } },
      { say: 'You now have a tool that every Chinese speaker uses all day. Typing a few words in Chinese is a small thing, and colleagues notice it.' },
    ],
    recap: [
      'Chinese is typed in pinyin: you type letters without tones and choose the characters from the candidates.',
      'Type whole words, use v for ü, and use an apostrophe where syllables could be split the wrong way (xi\'an).',
      'Before you send, read the characters back and check simplified or traditional.',
      'Greetings are safe at beginner level. Contracts, money and private details need a fluent person.',
    ],
    words: [
      { term: '输入法 (shūrùfǎ)', means: 'input method', say: 'shoo-roo-fah' },
      { term: '键盘 (jiànpán)', means: 'keyboard', say: 'jyen-pahn' },
      { term: '手机 (shǒujī)', means: 'mobile phone', say: 'show-jee' },
      { term: '电脑 (diànnǎo)', means: 'computer', say: 'dyen-now' },
      { term: '微信 (Wēixìn)', means: 'WeChat, a messaging app', say: 'way-sheen' },
      { term: '汉字 (Hànzì)', means: 'Chinese characters', say: 'hahn-dzuh' },
      { term: '简体字 (jiǎntǐzì)', means: 'simplified characters', say: 'jyen-tee-dzuh' },
      { term: '繁体字 (fántǐzì)', means: 'traditional characters', say: 'fahn-tee-dzuh' },
    ],
    homework: {
      deed: 'Add a pinyin keyboard and send a short Chinese message',
      how: '1. Add the Chinese (Simplified) pinyin keyboard in your phone or computer settings (search “add keyboard”). 2. Type three greetings: nihao, xiexie and hen gaoxing renshi ni. Choose the characters. 3. Send the message to a friend, a tutor or yourself in a notes app. 4. Take a screenshot showing the Chinese characters. Keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chin101-10',
    title: 'Reading names aloud: the registration desk',
    minutes: 13,
    goals: [
      'Read a Chinese name written in pinyin and say it clearly',
      'Ask a guest politely how to say or spell their name',
      'Handle a guest list with care, and make a pronunciation guide for a team',
    ],
    steps: [
      {
        say: 'Today’s case: you are volunteering at a registration desk. The guest list is printed in pinyin, and you must call the names and write their badges.',
        board: {
          title: 'On the Job · The registration desk',
          lines: [
            'Case: a guest list in pinyin, a line of people',
            'Say each name correctly and warmly',
            'Ask when you are not sure',
            'Tell your team how to say the hard ones',
          ],
        },
      },
      { say: 'Say a name right and a person feels welcome. Say it wrong again and again, and they feel unseen. Teachers, nurses and receptionists all face this.' },
      {
        say: 'First, how a name is built. In Chinese the family name comes first and the given name second. Wáng Lì: Wáng is the family name, Lì the given name.',
        board: {
          title: 'Surnames you will meet',
          lines: [
            'Wáng 王 wahng · Zhāng 张 jahng',
            'Liú 刘 lyoh · Chén 陈 chun',
            'Xú 徐 shyew · Zhōu 周 joe',
            'Cài 蔡 tsigh · Qián 钱 chyen',
            'Guō 郭 gwoh · Ōuyáng 欧阳 oh-yahng',
          ],
        },
      },
      { say: 'Most family names are one syllable. A few have two, like Ōuyáng, our professor’s name. Given names are one or two syllables.' },
      { phrase: { text: '张伟', say: 'Zhāng Wěi · jahng way (zh is curled)', means: 'Zhang Wei, a common name' } },
      {
        say: 'Now the sounds that catch people out. These are all things you practiced in unit one, but here they hide in names.',
        board: {
          title: 'Tricky sounds in names',
          lines: [
            'Xú: x + ü (written u): shyew',
            'Zhōu: zh curled, ou = “oh”: joe',
            'Cài: c is “ts”, puffed: tsigh',
            'Qián: q is a flat, smiling “ch”: chyen',
            'Yǔ: y + ü: yew',
          ],
        },
      },
      { phrase: { text: '徐杰', say: 'Xú Jié · shyew jyeh (x + ü; j is flat)', means: 'Xu Jie, a name' } },
      { phrase: { text: '蔡琳', say: 'Cài Lín · tsigh leen', means: 'Cai Lin, a name' } },
      { say: 'If a guest says a name is hard, do not apologize at length. Say it once, thank them for the help, and use it again later.' },
      { say: 'Many English documents drop the tone marks. The list says Zhang Wei, with no marks. Then you know the letters but not the tones, so ask.' },
      {
        say: 'To ask politely, say “qǐngwèn, nǐ xìng shénme?” That is: may I ask, what is your surname? The guest answers “Wǒ xìng Xú.”',
        board: {
          title: 'At the desk',
          lines: [
            'Qǐngwèn, nǐ xìng shénme?  May I ask your surname?',
            'Wǒ xìng Xú.   My surname is Xú.',
            'Nǐ shì Xú Jié ma?   Are you Xú Jié?',
            'Shì! / Bú shì.   Yes! / No.',
          ],
        },
      },
      { phrase: { text: '我姓王。', say: 'Wǒ xìng Wáng · wuh sheeng wahng', means: 'My surname is Wang' } },
      { say: 'To greet a guest by title, put the title after the surname: Wáng lǎoshī, “Teacher Wáng”, or Lǐ yīshēng, “Doctor Lǐ”.' },
      {
        lab: {
          title: 'Name tags at the brush desk',
          at: 1,
          intro: 'Come to the brush desk. Xiaoyu has written name tags in pinyin. Read each one aloud, and we will check it together.',
          steps: [
            { do: 'Read the first tag: Zhāng Wěi', see: 'Zh is curled, āng is “ahng” and high and level. Wěi is low. You say “jahng way”, and Xiaoyu nods.' },
            {
              do: 'Read the second tag: Xú Jié',
              ask: 'How do you say Xú?',
              replies: ['“zoo”, with a buzz', '“shyew”: a flat, smiling x, with rounded lips', '“shoo”, with a curled tongue'],
              right: 1,
              why: 'After x, a written u is really ü. So Xú is x with a rounded “ee” vowel, rising: shyew.',
            },
            { do: 'Read the third tag: Cài Lín', see: 'C is a puffed “ts”, like the end of “cats” but at the start. Lín is “leen”, rising. You say “tsigh leen”.' },
            {
              do: 'Pick the tag that starts with a CURLED ch',
              ask: 'Which name starts with a curled ch?',
              replies: ['Qián Chéng', 'Chén Xiǎo', 'Xú Jié'],
              right: 1,
              why: 'Chén is the curled ch. Qián starts with q, the flat, smiling ch, and Xú starts with x.',
            },
            { do: 'Greet the guest: Nǐ shì Wáng Lì ma?', see: 'She smiles: “Shì! Wǒ shì Wáng Lì.” You said it right. Wáng rose and Lì fell.' },
          ],
          record: 'Write the name that is hardest for you, and the sound in it that needs practice.',
          after: 'You do not need to be perfect. You need to be careful and ready to ask.',
        },
      },
      { speak: { text: '周宇', say: 'Zhōu Yǔ · joe yew', means: 'Zhou Yu, a name' } },
      { speak: { text: '请问，你姓什么？', say: 'Qǐngwèn, nǐ xìng shénme? · cheeng-wun, nee sheeng shun-muh', means: 'May I ask, what is your surname?' } },
      { speak: { text: '你是徐杰吗？', say: 'Nǐ shì Xú Jié ma? · nee shrr shyew jyeh mah', means: 'Are you Xu Jie?' } },
      { say: 'Say the name at the start and again at the goodbye. Using it twice shows you remembered it.' },
      { say: 'A guest list is private. Share it only with people who need it, never post a photo of it, and never swap a name for an English one unless asked.' },
      {
        say: 'Last, the handoff. When you know how the names go, write a short pronunciation guide for your team, so the next volunteer says them right too.',
        board: {
          title: 'A pronunciation guide for the team',
          lines: [
            'Name        | Sounds like  | Watch for',
            'Xú Jié      | shyew jyeh   | x + ü',
            'Cài Lín     | tsigh leen   | c = ts',
            'Zhāng Wěi   | jahng way    | curled zh',
          ],
        },
      },
      {
        check: {
          ask: 'The guest list says “Zhao Qiang” with no tone marks. What is the best thing to do?',
          replies: ['Guess how it sounds in English', 'Skip the guest’s name', 'Ask the guest and use the pinyin sounds you know', 'Give the guest an English name'],
          right: 2,
          why: 'Zh and q are sounds you know, and the guest can confirm the tones. Guessing in English or skipping the name does not welcome anyone.',
        },
      },
      {
        check: {
          ask: 'Which of these surnames hides a ü that is written as a plain u?',
          replies: ['Xú', 'Zhāng', 'Cài', 'Wáng'],
          right: 0,
          why: 'After x, j and q, ü is written u. So Xú is really x + ü: shyew.',
        },
      },
      {
        check: {
          ask: 'What is the kindest way to learn how to say a guest’s name?',
          replies: ['Say it your own way and hope', 'Ask: “Did I say your name right?”', 'Never use their name', 'Ask a stranger instead of the guest'],
          right: 1,
          why: 'Asking the person shows respect, and they are the best source. It costs ten seconds and is remembered.',
        },
      },
      { translate: { ask: 'Type the pinyin for “My surname is Liu.”', accept: ['Wǒ xìng Liú', 'Wǒ xìng Liú.', '我姓刘'], hint: 'Wǒ xìng …' } },
      { translate: { ask: 'Type the pinyin for “Are you Guo Fang?”', accept: ['Nǐ shì Guō Fāng ma?', 'Nǐ shì Guō Fāng ma', '你是郭芳吗'], hint: 'Nǐ shì … ma?' } },
      { listen: { text: '我姓徐。', ask: 'What did he say?', replies: ['My surname is Xu', 'My name is Xu Jie', 'I am a teacher'], right: 0, why: 'Wǒ xìng Xú: my surname is Xú. He gave only his family name.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Write the three sounds in names you most need to practice, with one name for each.', example: 'x + ü in Xú, c in Cài, curled zh in Zhāng.' } },
      { say: 'Names are where your pinyin meets real people. You can now read a list, ask a question, and help your team do the same.' },
    ],
    recap: [
      'In Chinese names the family name comes first: Wáng Lì has the family name Wáng.',
      'Watch the hidden sounds: x + ü in Xú, curled zh in Zhāng, c = ts in Cài, q in Qián.',
      'Ask politely: Qǐngwèn, nǐ xìng shénme? And never guess when you can ask.',
      'A guest list is private information: share it only with those who need it.',
    ],
    words: [
      { term: '王 (Wáng)', means: 'surname Wang (it also means king)', say: 'wahng' },
      { term: '李 (Lǐ)', means: 'surname Li (it also means plum)', say: 'lee' },
      { term: '张 (Zhāng)', means: 'surname Zhang', say: 'jahng' },
      { term: '徐 (Xú)', means: 'surname Xu', say: 'shyew' },
      { term: '周 (Zhōu)', means: 'surname Zhou', say: 'joe' },
      { term: '蔡 (Cài)', means: 'surname Cai', say: 'tsigh' },
      { term: '钱 (Qián)', means: 'surname Qian (it also means money)', say: 'chyen' },
      { term: '郭 (Guō)', means: 'surname Guo', say: 'gwoh' },
    ],
    homework: {
      deed: 'Write a pronunciation guide for six Chinese names and say them',
      how: '1. Pick six surnames from a public list (the link has one), plus a one-syllable given name each. 2. For each name write the pinyin with tone marks, how it sounds in plain letters, and the one tricky sound. 3. Say all six aloud and record once. 4. Keep the one-page guide, as if you were handing it to a team.',
      link: 'https://en.wikipedia.org/wiki/List_of_common_Chinese_surnames',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chin101-11',
    title: 'The front desk: welcoming a visitor in Mandarin',
    minutes: 13,
    goals: [
      'Welcome a visitor and offer a seat and tea in Mandarin',
      'Receive a business card politely',
      'Say honestly how much Mandarin you speak, and hand the visitor to a colleague',
    ],
    steps: [
      {
        say: 'Today’s case: you work a front desk. At two o’clock a visitor, Ms. Wáng Lì, arrives to meet your manager. She speaks Mandarin and English.',
        board: {
          title: 'On the Job · The front desk',
          lines: [
            'A visitor arrives for a meeting',
            'Greet, seat, offer a drink',
            'Take her card, tell the host she is here',
            'Be honest about your Mandarin',
          ],
        },
      },
      { say: 'You will not hold a long conversation. But five short phrases and a warm face make a guest feel welcomed, and they are all within your reach today.' },
      {
        say: 'Here are the five. Qǐng, “please”, starts a polite invitation. Notice how many of them you have heard before.',
        board: {
          title: 'Five front desk phrases',
          lines: [
            '欢迎！Huānyíng!  Welcome!',
            '请进。Qǐng jìn.  Please come in.',
            '请坐。Qǐng zuò.  Please sit.',
            '请喝茶。Qǐng hē chá.  Please have tea.',
            '请等一下。Qǐng děng yíxià.  One moment, please.',
          ],
        },
      },
      { phrase: { text: '欢迎！', say: 'Huānyíng · hwahn-yeeng (up, then rising)', means: 'Welcome!' } },
      { say: 'Say it with a smile, and stand if you can. The words are only half of a welcome.' },
      { phrase: { text: '请进。', say: 'Qǐng jìn · cheeng jeen (qǐng stays low)', means: 'Please come in' } },
      { say: 'Mind the tones in qǐng. Before jìn, zuò and hē it stays low and stops. Before děng it rises, because děng is a third tone too: qíng děng.' },
      { phrase: { text: '请坐。', say: 'Qǐng zuò · cheeng dzwoh', means: 'Please sit' } },
      { phrase: { text: '请喝茶。', say: 'Qǐng hē chá · cheeng huh chah', means: 'Please have tea' } },
      {
        say: 'Now her business card. In China and many Chinese-speaking workplaces, a card is given and taken with both hands and read. Follow your host’s lead.',
        board: {
          title: 'Receiving a business card',
          lines: [
            'Take it with both hands',
            'Read it: look, then say her name',
            'Do not write on it or pocket it at once',
            'Keep it on the table in front of you',
          ],
        },
      },
      { phrase: { text: '名片', say: 'míngpiàn · meeng-pyen', means: 'business card' } },
      { say: 'Say her name as you read the card. It shows you looked, and it lets her correct you if you got it wrong.' },
      {
        say: 'Next, be honest about your level. If she answers fast in Mandarin, you may not follow. Say so, kindly. Never pretend, because it creates mistakes.',
        board: {
          title: 'Say your level honestly',
          lines: [
            'Wǒ huì shuō yìdiǎn Zhōngwén.',
            'I can speak a little Chinese.',
            'Then switch to English, or ask a colleague',
            'Honest and polite beats fluent-sounding and wrong',
          ],
        },
      },
      { speak: { text: '我会说一点中文。', say: 'Wǒ huì shuō yìdiǎn Zhōngwén · wuh hway shwoh ee-dyen joong-wun', means: 'I can speak a little Chinese' } },
      { say: 'Some visitors will switch to English at once. That is fine. Your effort still counts, and she will remember the greeting.' },
      {
        lab: {
          title: 'Welcoming a visitor',
          at: 0,
          intro: 'Come to the demonstration table. I will play Ms. Wáng. You play the front desk, and we will use every phrase.',
          steps: [
            { do: 'Stand and greet her: 你好！欢迎！', see: 'Professor Ouyang, as Ms. Wáng, smiles and answers: “你好！谢谢！” A warm start.' },
            {
              do: 'Check her name: Nǐ shì Wáng Lì ma?',
              ask: 'She says “Shì.” What did she say?',
              replies: ['Yes, I am', 'No, I am not', 'Thank you'],
              right: 0,
              why: 'Shì repeats the verb: yes, that is me. A no would be bú shì.',
            },
            {
              do: 'Offer her tea',
              ask: 'Which phrase means “Please have tea”?',
              replies: ['Qǐng zuò', 'Qǐng jìn', 'Qǐng hē chá'],
              right: 2,
              why: 'Hē is to drink and chá is tea. Qǐng zuò is please sit, and qǐng jìn is please come in.',
            },
            {
              do: 'She holds out her business card',
              ask: 'What do you do?',
              replies: ['Take it with both hands, read it, say her name', 'Take it with one hand and pocket it', 'Write a note on it'],
              right: 0,
              why: 'Taking it with both hands and reading it shows respect. Pocketing it or writing on it can seem careless.',
            },
            { do: 'Say you will fetch her host: Qǐng děng yíxià', see: 'She sits. You tell your colleague: “Ms. Wáng is here for the two o’clock.” The handoff is done.' },
          ],
          record: 'Write the five phrases in order, as you would use them at the desk.',
          after: 'Five phrases, one warm face. That is a real front desk skill, at any language level.',
        },
      },
      { speak: { text: '欢迎！', say: 'Huānyíng · hwahn-yeeng', means: 'Welcome!' } },
      { speak: { text: '请坐。', say: 'Qǐng zuò · cheeng dzwoh', means: 'Please sit' } },
      {
        say: 'Good front desks also run on small habits. Greet within seconds, take a name and the person they are visiting, and follow your office’s sign-in rules.',
        board: {
          title: 'Front desk basics',
          lines: [
            'Greet within seconds, and smile',
            'Name, who they are visiting, time of arrival',
            'Sign-in or badge, as your office requires',
            'Tell the host before you walk the visitor in',
            'Keep visitor information private',
          ],
        },
      },
      { say: 'Vague handoffs fail. “A visitor is here” sends your colleague looking. A name and a time lets them act at once.' },
      {
        say: 'Last, the handoff note. It answers four questions: who is here, who for, when, and what you have already done. Keep it short.',
        board: {
          title: 'The handoff note',
          lines: [
            'Subject: Visitor at reception, 2:00',
            'Ms. Wáng Lì is here for your 2:00 meeting.',
            'She is seated and has been offered tea.',
            'She speaks Mandarin and English.',
          ],
        },
      },
      {
        check: {
          ask: 'Which phrase means “Please sit”?',
          replies: ['Qǐng jìn', 'Qǐng zuò', 'Qǐng děng yíxià', 'Qǐng hē chá'],
          right: 1,
          why: 'Zuò is to sit. Qǐng jìn is please come in, and qǐng děng yíxià is wait a moment.',
        },
      },
      {
        check: {
          ask: 'A visitor hands you her business card. What is the polite way to receive it?',
          replies: ['With one hand, then put it in your pocket', 'Write on it to remember her', 'With both hands, and read it', 'Hand it straight back'],
          right: 2,
          why: 'Two hands and a look at the card show respect. Writing on it or pocketing it right away is usually seen as careless.',
        },
      },
      {
        check: {
          ask: 'The visitor speaks fast Mandarin. You know only a little. What is the best thing to do?',
          replies: ['Pretend you understand', 'Stay silent', 'Speak faster', 'Say Wǒ huì shuō yìdiǎn Zhōngwén and switch to English or ask a colleague'],
          right: 3,
          why: 'Honest and polite works. Pretending can lead to a wrong message, and silence leaves the visitor unwelcome.',
        },
      },
      { translate: { ask: 'Type the pinyin for “Please come in.”', accept: ['Qǐng jìn', 'Qǐng jìn.', '请进'], hint: 'Qǐng + jìn' } },
      { translate: { ask: 'Type the pinyin for “I can speak a little Chinese.”', accept: ['Wǒ huì shuō yìdiǎn Zhōngwén', 'Wǒ huì shuō yìdiǎn Zhōngwén.', 'Wǒ huì shuō yì diǎn Zhōngwén', '我会说一点中文'], hint: 'Wǒ huì shuō …' } },
      { listen: { text: '请喝茶。', ask: 'What did she offer?', replies: ['Tea', 'A seat', 'A card'], right: 0, why: 'Qǐng hē chá: please have tea. Chá is tea, and you have known it since lesson two.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words how you would greet a visitor, seat her, offer tea and call your colleague.',
          look: ['huānyíng', 'qǐng', 'zuò', 'hē chá', 'děng'],
          model: 'Say huānyíng, then qǐng jìn and qǐng zuò. Offer tea with qǐng hē chá, take her card with both hands, say qǐng děng yíxià and tell your colleague she is here.',
        },
      },
      { say: 'Small, correct phrases carry a lot. A guest who is greeted in her own language remembers how the visit began.' },
    ],
    recap: [
      'Welcome a visitor with huānyíng, then qǐng jìn, qǐng zuò, qǐng hē chá and qǐng děng yíxià.',
      'Take a business card with both hands and read it. Follow your host’s lead.',
      'Say your level honestly: Wǒ huì shuō yìdiǎn Zhōngwén. Then switch to English or call a colleague.',
      'A good handoff note says who is here, for whom, when, and what you have done.',
    ],
    words: [
      { term: '欢迎 (huānyíng)', means: 'welcome', say: 'hwahn-yeeng' },
      { term: '请进 (qǐng jìn)', means: 'please come in', say: 'cheeng jeen' },
      { term: '请坐 (qǐng zuò)', means: 'please sit', say: 'cheeng dzwoh' },
      { term: '坐 (zuò)', means: 'to sit', say: 'dzwoh' },
      { term: '进 (jìn)', means: 'to enter', say: 'jeen' },
      { term: '名片 (míngpiàn)', means: 'business card', say: 'meeng-pyen' },
      { term: '说 (shuō)', means: 'to speak; to say', say: 'shwoh' },
      { term: '会 (huì)', means: 'can (a skill you have learned)', say: 'hway' },
      { term: '中文 (Zhōngwén)', means: 'the Chinese language', say: 'joong-wun' },
      { term: '一点 (yìdiǎn)', means: 'a little', say: 'ee-dyen' },
    ],
    homework: {
      deed: 'Role-play a visitor welcome and write the handoff note',
      how: '1. Write the five phrases in pinyin with tone marks. 2. Role-play the welcome with a friend, or play both parts and record yourself. 3. Write a three-sentence handoff note in English, as if to a colleague (who is here, for whom, what you did). 4. Keep the phrases page, the recording and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chin101-12',
    title: 'Learning with a person: a tutor, a partner and a mistake log',
    minutes: 13,
    goals: [
      'Ask for help in Mandarin when you do not understand',
      'Tell a tutor your level and goal, and ask for the correction you need',
      'Keep a mistake log, and stay safe on language platforms',
    ],
    steps: [
      {
        say: 'Today’s case: you have a first half-hour booked with a tutor or partner on a platform such as italki, Preply, HelloTalk or Tandem.',
        board: {
          title: 'On the Job · Learning with a person',
          lines: [
            'A first session with a tutor or partner',
            'Say your level, ask for help, ask for correction',
            'Write down what you learn',
            'Keep yourself and your information safe',
          ],
        },
      },
      { say: 'A person can hear what a book cannot: your tones, your rhythm, your hesitation. Three things make a session pay off, and each is a skill.' },
      { say: 'One, tell them your level and goal. Two, have a few phrases that ask for help. Three, keep a record afterward so a correction is never lost.' },
      {
        say: 'Here are four lifelines. Learn them by heart, and you can keep a conversation going when you are lost.',
        board: {
          title: 'Four lifelines',
          lines: [
            '请再说一遍。Qǐng zài shuō yí biàn.  Please say it once more.',
            '请说慢一点。Qǐng shuō màn yìdiǎn.  Please speak a bit slower.',
            '我听不懂。Wǒ tīng bu dǒng.  I do not understand (what I hear).',
            '对吗？Duì ma?  Is that right?',
          ],
        },
      },
      { phrase: { text: '请再说一遍。', say: 'Qǐng zài shuō yí biàn · cheeng dzigh shwoh ee byen', means: 'Please say it once more' } },
      { say: 'Notice yí in yí biàn: it rises because biàn falls. It is the tone change from earlier this unit, in a sentence you will really use.' },
      { phrase: { text: '请说慢一点。', say: 'Qǐng shuō màn yìdiǎn · cheeng shwoh mahn ee-dyen', means: 'Please speak a little slower' } },
      { phrase: { text: '我听不懂。', say: 'Wǒ tīng bu dǒng · wuh teeng boo doong (bu is light)', means: 'I do not understand (what I hear)' } },
      { phrase: { text: '对吗？', say: 'Duì ma? · dway mah', means: 'Is that right?' } },
      { say: 'Tīng bu dǒng means you heard the sounds but could not make sense of them. It is polite, and it tells a tutor where to slow down.' },
      {
        say: 'Now tell your tutor what you want: you are a beginner, and tones and pinyin come first. Some tutors let small tone slips pass, so ask them not to.',
        board: {
          title: 'Tell your tutor',
          lines: [
            'Your level: complete beginner',
            'Your goal: tones and pinyin first',
            'Ask to be corrected on tones, every time',
            'Ask for one thing to practice before next time',
          ],
        },
      },
      {
        say: 'After the session, write three rows in a mistake log, while you still remember. A good row says what you said, what is better, and why.',
        board: {
          title: 'A mistake log, one row each',
          lines: [
            'I said      | Better       | Why',
            'bù shì      | bú shì       | bù changes before a 4th tone',
            'nì hào      | ní hǎo       | nǐ rises before a third tone',
            'sī (flat)   | shī (curled) | sh needs the tongue curled',
          ],
        },
      },
      { speak: { text: '请再说一遍。', say: 'Qǐng zài shuō yí biàn · cheeng dzigh shwoh ee byen', means: 'Please say it once more' } },
      { speak: { text: '请说慢一点。', say: 'Qǐng shuō màn yìdiǎn · cheeng shwoh mahn ee-dyen', means: 'Please speak a little slower' } },
      { speak: { text: '我听不懂。', say: 'Wǒ tīng bu dǒng · wuh teeng boo doong', means: 'I do not understand' } },
      {
        say: 'Safety matters on every platform. Keep chat and payment inside it. Never give your address, phone number or bank details to a tutor or a stranger.',
        board: {
          title: 'Stay safe on language platforms',
          lines: [
            'Chat and pay inside the platform only',
            'No address, phone number or bank details',
            'Ask before recording a lesson, and say why',
            'End a session that feels wrong, and report it',
          ],
        },
      },
      { say: 'A common scam asks you to pay outside the platform “to save the fee.” If anyone asks, say no, and tell the platform. Real tutors do not mind.' },
      {
        say: 'Last, your first message. Make it short, polite and specific. It tells the tutor who you are, and it starts the relationship well.',
        board: {
          title: 'A first message to a tutor',
          lines: [
            'Hello! 你好！ I am a complete beginner.',
            'I am learning pinyin and the four tones.',
            'Could you correct my tones in every lesson?',
            'Could we start with a 30-minute trial?',
            'Thank you! 谢谢！',
          ],
        },
      },
      {
        check: {
          ask: 'You did not catch what your partner said. Which phrase is best?',
          replies: ['Qǐng zài shuō yí biàn', 'Wǒ shì xuésheng', 'Bú kèqi', 'Zàijiàn'],
          right: 0,
          why: 'Qǐng zài shuō yí biàn asks for it once more, which is just what you need. The others do not ask for help.',
        },
      },
      {
        check: {
          ask: 'A tutor asks you to pay by private bank transfer, outside the platform. What do you do?',
          replies: ['Pay quickly, to be polite', 'Keep paying and chatting inside the platform, and report the request', 'Send your ID to prove who you are', 'Stop learning Mandarin'],
          right: 1,
          why: 'Payment and chat belong inside the platform, where you have protection. A request to move outside is a warning sign. Report it.',
        },
      },
      {
        check: {
          ask: 'Which mistake-log row will help you most?',
          replies: ['“Bad tones”', '“Tutor was fast”', '“Try harder”', '“Said bù shì, better bú shì: bù changes before a 4th tone”'],
          right: 3,
          why: 'A useful row says exactly what you said, what is better and the rule behind it. Then you can find and fix the same mistake next time.',
        },
      },
      { translate: { ask: 'Type the pinyin for “Please say it once more.”', accept: ['Qǐng zài shuō yí biàn', 'Qǐng zài shuō yí biàn.', 'Qǐng zài shuō yī biàn', '请再说一遍'], hint: 'Qǐng zài shuō …' } },
      { translate: { ask: 'Type the pinyin for “I do not understand (what I hear).”', accept: ['Wǒ tīng bu dǒng', 'Wǒ tīng bu dǒng.', 'Wǒ tīng bù dǒng', '我听不懂'], hint: 'Wǒ tīng bu …' } },
      { listen: { text: '请说慢一点。', ask: 'What did she ask?', replies: ['Please speak slower', 'Please say it again', 'Please sit down'], right: 0, why: 'Qǐng shuō màn yìdiǎn: please speak a little slower. Màn is slow.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Write your own first message to a tutor: your level, your goal and one request.', example: 'I am a beginner. I want to work on tones. Please correct my tones every time.' } },
      { say: 'A tutor is the best teacher you can have for tones, and you now know how to use one well: ask, listen, log and stay safe.' },
    ],
    recap: [
      'Four lifelines keep you going: qǐng zài shuō yí biàn, qǐng shuō màn yìdiǎn, wǒ tīng bu dǒng, and duì ma?',
      'Tell a tutor your level and your goal, and ask for correction on tones every time.',
      'A mistake log row says what you said, what is better and the rule behind it.',
      'Stay on the platform for chat and payment, share no private details, and ask before recording.',
    ],
    words: [
      { term: '再 (zài)', means: 'again; once more', say: 'dzigh' },
      { term: '一遍 (yí biàn)', means: 'one time through; once', say: 'ee byen' },
      { term: '慢 (màn)', means: 'slow', say: 'mahn' },
      { term: '听不懂 (tīng bu dǒng)', means: 'cannot understand (by hearing)', say: 'teeng boo doong' },
      { term: '对吗 (duì ma)', means: 'is that right?', say: 'dway mah' },
      { term: '练习 (liànxí)', means: 'to practice; practice', say: 'lyen-shee' },
      { term: '学 (xué)', means: 'to study; to learn', say: 'shweh' },
      { term: '错 (cuò)', means: 'wrong; a mistake', say: 'tswoh' },
    ],
    homework: {
      deed: 'Write a first message to a tutor or partner and start a mistake log',
      how: '1. Write a four-line message in English with one Chinese line: your level, your goal (tones first), a request for tone correction, and a thank you. 2. Send it to a real tutor or language partner through their platform, or to a Mandarin-speaking friend or teacher. 3. Start a mistake log with five rows from lessons five to twelve. 4. Keep the message and the log. Give no private details, and do not book or pay for anything for this task.',
      link: 'https://www.italki.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chin101-13',
    title: 'Your project, part one: plan a one-minute introduction',
    minutes: 13,
    goals: [
      'Choose a real listener and a goal for your project',
      'Build a short script from the sentences you already own',
      'Write a checklist that says when the project is done',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one thing, and it is yours to keep: a one-minute introduction of yourself, in Mandarin.',
        board: {
          title: 'Your Project · Plan it',
          lines: [
            'The project: a 60-second Mandarin self-introduction',
            'Four sittings: plan, record, check, show',
            'You keep a recording, a script and a log',
            'One real listener gives you feedback',
          ],
        },
      },
      { say: 'Why this project? It uses everything: tones, pinyin, tone changes, sentences and names. And it is real: you can send it to a tutor or a friend.' },
      { say: 'Step one is the plan. A plan answers four questions: who will listen, what will be in it, where will it live, and how will you know it is finished.' },
      {
        say: 'Write the answers on one page. It takes ten minutes and saves hours later.',
        board: {
          title: 'The plan on one page',
          lines: [
            'Who listens? A real person: tutor, friend, teacher',
            'What is in it? Eight to ten short sentences',
            'Where does it live? A message, a folder, a profile',
            'Which words must I look up? Two or three of mine',
            'Done when… (a checklist, in this lesson)',
          ],
        },
      },
      { say: 'Pick a real listener first. A tutor, a language partner, a Mandarin-speaking friend or a teacher. A project with a real listener gets finished.' },
      {
        say: 'Here is a sample script. It uses only sentences from this class. Swap in your own name, country and job.',
        board: {
          title: 'A sample script to adapt',
          lines: [
            '你好！Nǐ hǎo!',
            '我叫 Sam。Wǒ jiào Sam.',
            '我是美国人。Wǒ shì Měiguó rén.',
            '我是学生。Wǒ shì xuésheng.',
            '你呢？Nǐ ne?  很高兴认识你！',
          ],
        },
      },
      { phrase: { text: '我是美国人。', say: 'Wǒ shì Měiguó rén · wuh shrr may-gwoh run', means: 'I am American' } },
      { phrase: { text: '你呢？', say: 'Nǐ ne? · nee nuh (ne is light)', means: 'And you?' } },
      { phrase: { text: '我是学生。', say: 'Wǒ shì xuésheng · wuh shrr shweh-shung', means: 'I am a student' } },
      { say: 'Nǐ ne? means “and you?” It is a friendly way to end, and it invites an answer. It turns a recording into a conversation.' },
      { phrase: { text: '很高兴认识你。', say: 'Hěn gāoxìng rènshi nǐ · hun gow-sheeng run-shrr nee', means: 'Nice to meet you' } },
      { say: 'Build each sentence from a pattern you own: greeting, name, where you are from, what you do, nice to meet you. Eight to ten are plenty.' },
      {
        say: 'Two or three words will be yours alone, such as your country or your job. You must look those up, and you must check them.',
        board: {
          title: 'Looking up a word safely',
          lines: [
            'Find it in an English-Chinese dictionary',
            'Check the pinyin and the tone marks',
            'Listen to a native recording (Forvo, dictionary audio)',
            'Look for a second source before you trust it',
          ],
        },
      },
      { say: 'Some you know: Měiguó rén, American. Others: Jiānádà rén, Canadian, and Yīngguó rén, British. For anything else, use the four steps above.' },
      { say: 'A word on privacy. Use your first name only. Leave out your address, phone number and the name of your school or workplace. You choose who hears it.' },
      {
        say: 'Last, write what “done” means. Without it, a project never ends. Here is a checklist you can copy.',
        board: {
          title: 'Done when…',
          lines: [
            'Every syllable has its right tone mark in the script',
            'Tone changes are marked in a second color',
            'The recording is 60 seconds or less, slow and clear',
            'A real person has listened and answered',
            'It is saved where I can find it',
          ],
        },
      },
      { speak: { text: '你好！', say: 'Ní hǎo · nee how (nǐ rises)', means: 'Hello!' } },
      { speak: { text: '我是学生。你呢？', say: 'Wǒ shì xuésheng. Nǐ ne? · wuh shrr shweh-shung. nee nuh', means: 'I am a student. And you?' } },
      { speak: { text: '很高兴认识你！', say: 'Hěn gāoxìng rènshi nǐ · hun gow-sheeng run-shrr nee', means: 'Nice to meet you!' } },
      {
        check: {
          ask: 'Who is the best listener for your project?',
          replies: ['A crowd on a public site, with your address on it', 'Nobody: it is only for you', 'A real tutor, friend or classmate who can answer you', 'A famous teacher you have never met'],
          right: 2,
          why: 'A real person who can answer makes you finish and gives you feedback. Public posts with private details are never a good idea.',
        },
      },
      {
        check: {
          ask: 'You want to say “I am Canadian” but you do not know the word. What is the best first move?',
          replies: ['Guess from English sounds', 'Look it up, check the tones and listen to a recording', 'Leave the sentence out', 'Use any random website'],
          right: 1,
          why: 'A dictionary gives the word and the tones, and a recording lets your ear check them. A second source confirms it.',
        },
      },
      {
        check: {
          ask: 'Which goal is best for a beginner’s one-minute introduction?',
          replies: ['Sound exactly like a native speaker', 'Learn five hundred characters first', 'Give a long speech with new grammar', 'Say eight to ten clear sentences with the right tones, heard by one real person'],
          right: 3,
          why: 'A small, clear goal can be finished and checked. A native sound or a long speech is not realistic yet.',
        },
      },
      { translate: { ask: 'Type the pinyin for “And you?”', accept: ['Nǐ ne?', 'Nǐ ne', '你呢'], hint: 'Nǐ + ne' } },
      { translate: { ask: 'Type the pinyin for “I am American.”', accept: ['Wǒ shì Měiguó rén', 'Wǒ shì Měiguó rén.', '我是美国人'], hint: 'Wǒ shì … rén' } },
      { listen: { text: '我是学生，你呢？', ask: 'What is he asking at the end?', replies: ['What is your name?', 'And you?', 'Are you a student?'], right: 1, why: 'Nǐ ne? means and you? He said he is a student and turned the question to you.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Write your project in one line: who will listen, and what the recording will say.', example: 'A one-minute introduction for my tutor: greeting, name, country, job, nice to meet you.' } },
      { say: 'You now have a project, a listener and a finish line. The next lesson turns your plan into sound.' },
    ],
    recap: [
      'The project is a one-minute Mandarin introduction, with a pinyin script and a recording, heard by one real person.',
      'A plan answers who listens, what is in it, where it lives, and how you will know it is done.',
      'Build the script from sentences you own, and look up your own words in two sources.',
      'Keep it private: first name only, and choose who gets the recording.',
    ],
    words: [
      { term: '自我介绍 (zìwǒ jièshào)', means: 'self-introduction', say: 'dzuh-wuh jyeh-show' },
      { term: '计划 (jìhuà)', means: 'plan', say: 'jee-hwah' },
      { term: '录音 (lùyīn)', means: 'recording; to record', say: 'loo-yeen' },
      { term: '目标 (mùbiāo)', means: 'goal', say: 'moo-byow' },
      { term: '国家 (guójiā)', means: 'country', say: 'gwoh-jyah' },
      { term: '加拿大人 (Jiānádà rén)', means: 'Canadian (person)', say: 'jyen-ah-dah run' },
      { term: '英国人 (Yīngguó rén)', means: 'British (person)', say: 'eeng-gwoh run' },
      { term: '你呢 (nǐ ne)', means: 'and you?', say: 'nee nuh' },
    ],
    homework: {
      deed: 'Plan your one-minute introduction on one page',
      how: '1. Choose your real listener (a tutor, a friend, a teacher). 2. Write eight to ten sentences from lessons one to twelve, plus two or three words you look up in a dictionary and check against a recording. 3. Write the script in pinyin with tone marks. 4. Write your five-line “done when” checklist. Keep the one-page plan.',
      link: 'https://www.mdbg.net/chinese/dictionary',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chin101-14',
    title: 'Your project, part two: script and three recorded takes',
    minutes: 13,
    goals: [
      'Turn your plan into a marked script',
      'Practice a line with chunking and shadowing',
      'Record three clear, slow takes and save them',
    ],
    steps: [
      {
        say: 'Today you turn the plan into sound. First a script, then three recordings. They will not be perfect. They only have to be honest.',
        board: {
          title: 'Your Project · Do it',
          lines: [
            'Write the script, say it, then record it',
            'Three takes, with no editing yet',
            'Slow beats fast: speed comes later',
            'Save every take, with a clear name',
          ],
        },
      },
      {
        say: 'Write your script one line per sentence. Under each line put what you will really say, with the tone changes, and the English meaning.',
        board: {
          title: 'The script format',
          lines: [
            '你好！',
            'Nǐ hǎo!',
            'Ní hǎo!      (what you really say)',
            'Hello!',
          ],
        },
      },
      { say: 'Mark every pair of thirds, every 不 and every 一 in a second color. Those are the places your mouth and your eyes will disagree.' },
      { say: 'Now say it before you record anything. Say each line slowly, aloud, with the page in your hand. Mouth first, phone second.' },
      { phrase: { text: '我学中文。', say: 'Wǒ xué Zhōngwén · wuh shweh joong-wun', means: 'I study Chinese' } },
      { phrase: { text: '我开始学中文。', say: 'Wǒ kāishǐ xué Zhōngwén · wuh kigh-shrr shweh joong-wun', means: 'I have started learning Chinese' } },
      {
        say: 'A line that trips you needs a method. Here are three that teachers use. Chunking, back-chaining and shadowing.',
        board: {
          title: 'Three practice moves',
          lines: [
            'Chunking: two or three syllables at a time, then join',
            'Back-chaining: start from the end of the line',
            'Shadowing: say it a half-beat behind a recording',
            'Exaggerate the tones, then relax them',
          ],
        },
      },
      { say: 'Back-chaining: for Hěn gāoxìng rènshi nǐ, say nǐ, then rènshi nǐ, then gāoxìng rènshi nǐ, then the whole line. Each piece ends on a part you know.' },
      { say: 'Shadowing copies tone and rhythm together. Play a native recording of a line and say it just behind the voice. Forvo and dictionary sites have many.' },
      { phrase: { text: '加油！', say: 'Jiāyóu! · jyah-yoh', means: 'Keep it up! Go!' } },
      { phrase: { text: '很好听！', say: 'Hěn hǎotīng · hun how-teeng (hěn rises)', means: 'That sounds good!' } },
      {
        lab: {
          title: 'Chunk and shadow at the brush desk',
          at: 1,
          intro: 'Come to the brush desk. Xiaoyu will help us practice one line from your script, with all three moves.',
          steps: [
            { do: 'Say the first line as one smooth tune: Nǐ hǎo!', see: 'Ní hǎo, with the rise and the dip joined and no pause in the middle. Xiaoyu nods.' },
            {
              do: 'You stumble on 很高兴认识你',
              ask: 'What is the best fix for a line you stumble on?',
              replies: ['Say it faster until it works', 'Practice two or three syllables at a time, then join them', 'Leave the sentence out'],
              right: 1,
              why: 'Small pieces give your mouth time to learn each shape. Speed comes after the pieces are solid.',
            },
            { do: 'Shadow Xiaoyu: repeat just behind her', see: 'You are half a beat behind, matching her pitch and rhythm. Your tones come out closer to hers without thinking.' },
            {
              do: 'Plan your first take',
              ask: 'Which is better for a first recording?',
              replies: ['Fast, so it sounds fluent', 'Slow, with every tone clear', 'Whispered, so no one hears'],
              right: 1,
              why: 'Slow and clear lets you hear your tones, and a listener can follow them. You can speed up in later takes.',
            },
          ],
          record: 'Write the line that trips you most, and the move you will use on it.',
          after: 'Pick the move, practice the line for two minutes, and try again. That is how a pronunciation habit gets built.',
        },
      },
      {
        say: 'Time to record. Use any voice recorder on your phone. Audacity is a free program for a computer, if you want to trim silence later.',
        board: {
          title: 'Recording checklist',
          lines: [
            'Quiet room; phone a hand-span from your mouth',
            'Record ten seconds and listen back',
            'Say the whole script, slowly, three times',
            'Name the files: intro-take1, take2, take3',
            'Do not delete: you will compare them',
          ],
        },
      },
      { say: 'Count your time. Eight to ten short sentences, said slowly, should run about forty-five to sixty seconds. Longer means cut a sentence.' },
      { say: 'Do not edit yet. The three takes are for the next lesson, when you listen and compare. Today you only collect them.' },
      { say: 'Be kind to yourself on take one. Almost everyone’s first take is flat, fast and full of pauses. That is why you do three.' },
      { speak: { text: '我学中文。', say: 'Wǒ xué Zhōngwén · wuh shweh joong-wun', means: 'I study Chinese' } },
      { speak: { text: '加油！', say: 'Jiāyóu · jyah-yoh', means: 'Keep it up!' } },
      { speak: { text: '很好听！', say: 'Hěn hǎotīng · hun how-teeng (hěn rises)', means: 'That sounds good!' } },
      {
        check: {
          ask: 'Your first take sounds flat: every syllable on one note. What is the likely cause?',
          replies: ['You read the words without thinking about the tones', 'Your phone is too old', 'You spoke too slowly', 'You used too many tone marks'],
          right: 0,
          why: 'Flat reading means the tones were not in your head. Go back to the marks in your script, hum each shape, and record again.',
        },
      },
      {
        check: {
          ask: 'Why do you keep all three takes instead of deleting the first two?',
          replies: ['To fill your phone', 'To send all three to everyone', 'To compare them and hear your progress', 'Because deleting is not allowed'],
          right: 2,
          why: 'Next lesson you compare takes, and hearing take three against take one shows exactly what improved and what did not.',
        },
      },
      {
        check: {
          ask: 'What does shadowing help you match best?',
          replies: ['Spelling', 'The tone and rhythm of a native speaker', 'Characters', 'Typing speed'],
          right: 1,
          why: 'In shadowing you follow a voice a half-beat behind, so your pitch and timing copy it. It trains the ear and the mouth together.',
        },
      },
      { translate: { ask: 'Type the pinyin for “I study Chinese.”', accept: ['Wǒ xué Zhōngwén', 'Wǒ xué Zhōngwén.', '我学中文'], hint: 'Wǒ xué …' } },
      { translate: { ask: 'Type the pinyin for “recording”.', accept: ['lùyīn', 'lù yīn', '录音'], hint: 'lù + yīn' } },
      { listen: { text: '我学中文。', ask: 'What did she say?', replies: ['I study Chinese', 'I am Chinese', 'I am a teacher'], right: 0, why: 'Wǒ xué Zhōngwén: I study Chinese. Xué is to study, and Zhōngwén is the Chinese language.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain two ways to fix a line you keep stumbling on.',
          look: ['chunk', 'slow', 'shadow', 'end', 'tone'],
          model: 'Practice two or three syllables at a time and then join them, or start from the end of the line and add words. You can also shadow a native recording a half-beat behind.',
        },
      },
      { say: 'You have a script and three honest takes. In the next lesson you learn to listen to them the way a teacher does.' },
    ],
    recap: [
      'Write the script one line at a time, with what you really say (the tone changes) under each line.',
      'Fix a hard line with chunking, back-chaining or shadowing, and exaggerate the tones first.',
      'Record three slow, clear takes in a quiet room, name the files, and keep all of them.',
      'Do not edit yet. Comparing the takes is the next step.',
    ],
    words: [
      { term: '句子 (jùzi)', means: 'sentence', say: 'jyew-dzuh' },
      { term: '开始 (kāishǐ)', means: 'to begin', say: 'kigh-shrr' },
      { term: '声音 (shēngyīn)', means: 'voice; sound', say: 'shung-yeen' },
      { term: '清楚 (qīngchu)', means: 'clear', say: 'cheeng-choo' },
      { term: '快 (kuài)', means: 'fast', say: 'kwigh' },
      { term: '跟读 (gēndú)', means: 'to repeat after (shadowing)', say: 'gun-doo' },
      { term: '好听 (hǎotīng)', means: 'pleasant to hear', say: 'how-teeng' },
      { term: '加油 (jiāyóu)', means: 'keep it up; go!', say: 'jyah-yoh' },
    ],
    homework: {
      deed: 'Write your marked script and record three takes',
      how: '1. Copy your plan’s script onto one page, one line per sentence, with a line below for what you really say (tone changes in a second color) and the English. 2. Practice each line aloud, using chunking or shadowing on any that trips you. 3. Record three slow takes on your phone, in a quiet room. 4. Save them as intro-take1, take2 and take3. Keep the page and the files.',
      link: 'https://www.audacityteam.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chin101-15',
    title: 'Your project, part three: check, compare and improve',
    minutes: 13,
    goals: [
      'Check a recording in three passes: meaning, tones and sounds',
      'Compare your tones with a native recording',
      'Ask one real listener for feedback and fix the top three problems',
    ],
    steps: [
      {
        say: 'Real work is rarely right the first time. People who do it for a living review it, fix it and review again. Today that is you.',
        board: {
          title: 'Your Project · Check and improve',
          lines: [
            'Listen to your takes with the script',
            'Compare with a native recording',
            'Ask a real person for feedback',
            'Fix three things, then record again',
          ],
        },
      },
      { say: 'Listen to all three takes, in order, with the script in front of you. Do not judge yourself yet. Just notice.' },
      {
        say: 'Then check in three passes. One pass for each kind of problem, so you do not try to hear everything at once.',
        board: {
          title: 'Three passes',
          lines: [
            '1 Meaning: right words, right order?',
            '2 Tones: each syllable, and the changes',
            '3 Sounds: zh/ch/sh, q/x/j, ü, -n/-ng',
            'Mark each line: OK, or ?',
          ],
        },
      },
      { say: 'Pass one, meaning. Did you say the words you wrote? Skipped words and swapped words show up here.' },
      { say: 'Pass two, tones. This is the one that matters most. Hum each syllable’s shape from the script, and see whether your voice did it.' },
      { say: 'Pass three, sounds. Listen for the pairs from lesson six: x and sh, q and ch, ü and u, and -n and -ng.' },
      {
        say: 'Do not trust your own ear alone. A beginner hears Mandarin through English. Check against a model, then check against a person.',
        board: {
          title: 'Compare with a model',
          lines: [
            'Find the word in a dictionary with audio, or Forvo',
            'Say it right after the model, and record that',
            'Hum both: does your tone shape match?',
            'Fix the biggest gap first',
          ],
        },
      },
      { phrase: { text: '请听一下。', say: 'Qǐng tīng yíxià · cheeng teeng ee-shyah', means: 'Please listen for a moment' } },
      { phrase: { text: '请告诉我。', say: 'Qǐng gàosu wǒ · cheeng gow-soo wuh', means: 'Please tell me' } },
      {
        say: 'Now send your best take and your script to your real listener. Ask for something specific. A vague request gets a vague answer.',
        board: {
          title: 'Ask for feedback',
          lines: [
            'Send the recording and the pinyin script',
            'Ask: two things clear, one thing to fix',
            'Ask about tones first',
            'Say thank you: Xièxie! 谢谢你！',
          ],
        },
      },
      { phrase: { text: '谢谢你！', say: 'Xièxie nǐ · shyeh-shyeh nee', means: 'Thank you!' } },
      { say: 'When the feedback comes, say thank you, even if it stings. Then sort it. Which problems change what the listener understands? Fix those first.' },
      { say: 'Choose three fixes, no more. People who fix everything at once usually give up. Make three fixes, record again, then compare take one with take four.' },
      { phrase: { text: '再来一遍。', say: 'Zài lái yí biàn · dzigh lye ee byen', means: 'Once more, from the top' } },
      {
        say: 'Keep a record of what you changed. It shows your progress, and it is the kind of note a professional keeps.',
        board: {
          title: 'The revision log',
          lines: [
            'Take 1: tone 3 too high in Měiguó → low, half-third',
            'Take 2: ü in lǜ not rounded → round the lips',
            'Take 3: too fast → slower by a third',
            'Take 4: all three fixes in, ready to show',
          ],
        },
      },
      { speak: { text: '请听一下。', say: 'Qǐng tīng yíxià · cheeng teeng ee-shyah', means: 'Please listen for a moment' } },
      { speak: { text: '请告诉我。', say: 'Qǐng gàosu wǒ · cheeng gow-soo wuh', means: 'Please tell me' } },
      { speak: { text: '谢谢你！', say: 'Xièxie nǐ · shyeh-shyeh nee', means: 'Thank you!' } },
      {
        check: {
          ask: 'Your listener says two of your tones were off and the rest was clear. What do you do?',
          replies: ['Redo the whole project', 'Fix those two tones, record again and compare', 'Delete the recording', 'Ignore it'],
          right: 1,
          why: 'Two clear, specific problems are easy to fix. Fix them, record again, and compare the new take with the old one.',
        },
      },
      {
        check: {
          ask: 'Which request for feedback is best?',
          replies: ['“Was it good?”', '“Rate it from 1 to 10.”', '“Do you think I am bad at this?”', '“Please tell me two things that were clear and one thing to fix, tones first.”'],
          right: 3,
          why: 'A specific request gets a specific answer you can act on. Yes-or-no and number questions teach you very little.',
        },
      },
      {
        check: {
          ask: 'You find twenty problems in your recording. What is the best next step?',
          replies: ['Fix all twenty at once', 'Add more sentences', 'Choose the three that matter most, fix them and record again', 'Stop the project'],
          right: 2,
          why: 'Three fixes at a time are small enough to finish, and each new take shows real progress. Twenty at once is how people give up.',
        },
      },
      { translate: { ask: 'Type the pinyin for “Please tell me.”', accept: ['Qǐng gàosu wǒ', 'Qǐng gàosu wǒ.', 'Qǐng gàosù wǒ', '请告诉我'], hint: 'Qǐng gào…' } },
      { translate: { ask: 'Type the pinyin for “Please listen for a moment.”', accept: ['Qǐng tīng yíxià', 'Qǐng tīng yíxià.', 'Qǐng tīng yí xià', '请听一下'], hint: 'Qǐng tīng …' } },
      { listen: { text: '请告诉我。', ask: 'What did she ask?', replies: ['Please tell me', 'Please sit', 'Please wait'], right: 0, why: 'Qǐng gàosu wǒ: please tell me. Gàosu is to tell, and wǒ is me.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { note: { prompt: 'Write the three fixes you will make, in order of importance.', example: '1. Tone three in Měiguó. 2. Round my lips for ü. 3. Slow down.' } },
      { say: 'You now know how to review your own work, and how to ask for the kind of help that actually helps. One lesson left.' },
    ],
    recap: [
      'Check a recording in three passes: meaning, tones, then sounds.',
      'Compare with a native recording, and ask one real listener for two things clear and one to fix.',
      'Fix the top three problems only, record again, and compare take one with take four.',
      'Keep a revision log: it shows your progress and what you changed.',
    ],
    words: [
      { term: '检查 (jiǎnchá)', means: 'to check', say: 'jyen-chah' },
      { term: '改 (gǎi)', means: 'to change; to correct', say: 'guy' },
      { term: '比较 (bǐjiào)', means: 'to compare', say: 'bee-jyow' },
      { term: '进步 (jìnbù)', means: 'progress', say: 'jeen-boo' },
      { term: '反馈 (fǎnkuì)', means: 'feedback', say: 'fahn-kway' },
      { term: '听 (tīng)', means: 'to listen; to hear', say: 'teeng' },
      { term: '告诉 (gàosu)', means: 'to tell', say: 'gow-soo' },
      { term: '更好 (gèng hǎo)', means: 'better', say: 'gung how' },
    ],
    homework: {
      deed: 'Review your three takes, compare with a model and ask one person',
      how: '1. Listen to your three takes with your script, in three passes: meaning, tones, sounds. Mark each line OK or ?. 2. Look up three words you marked in a dictionary with audio or on Forvo, say them after the model and compare. 3. Send your best take and script to your real listener and ask for two things clear and one to fix, tones first. 4. Write your three fixes. Keep the marked script and the message.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chin101-16',
    title: 'Your project, part four: finish it, show it, name it',
    minutes: 14,
    goals: [
      'Record a final take and gather your work into one folder',
      'Share it safely with the people you choose',
      'Describe it honestly on a résumé, a profile and in an interview',
    ],
    steps: [
      {
        say: 'Today you finish. A project is not done until someone has it, and until you can say what it was and what you learned.',
        board: {
          title: 'Your Project · Finish and show it',
          lines: [
            'Record the final take',
            'Put it all in one folder',
            'Share it with your listener',
            'Describe it honestly: résumé, profile, interview',
          ],
        },
      },
      { say: 'Record your final take. It can be your best earlier take, or a fourth with your three fixes. Listen once, front to back, the way your listener will.' },
      {
        say: 'Gather your work in one folder. That folder is the project, and it is yours to keep.',
        board: {
          title: 'The finished folder',
          lines: [
            'The final recording',
            'The marked pinyin script',
            'Your revision log: what you fixed',
            'The feedback you got, with its date',
          ],
        },
      },
      { say: 'Now share it. Send the recording to the listener you chose, with the script, and thank them for the feedback you used.' },
      {
        say: 'Where else could it live? Choose places where you control who sees it.',
        board: {
          title: 'Where it can live',
          lines: [
            'A message or email to your tutor or friend',
            'A language-exchange profile (HelloTalk, Tandem)',
            'A private folder shared only with chosen people',
            'First name only, and no address or phone number',
          ],
        },
      },
      { say: 'Credit your helpers. If a tutor corrected your tones, say so. It is honest, and it is how people actually learn.' },
      {
        say: 'On a résumé or a LinkedIn Languages section, be honest on level. Beginner (LinkedIn says elementary) is respectable. Fluent is risky if tested.',
        board: {
          title: 'On a résumé or profile',
          lines: [
            'Languages: English (native) · Mandarin (beginner)',
            'Self-study: tones, pinyin, greetings, introductions',
            'Recorded and revised a one-minute introduction',
            'Got feedback from a native speaker and fixed tones',
          ],
        },
      },
      { phrase: { text: '简历', say: 'jiǎnlì · jyen-lee (low, then falling)', means: 'résumé' } },
      { phrase: { text: '面试', say: 'miànshì · myen-shrr', means: 'interview' } },
      { phrase: { text: '我想学中文。', say: 'Wǒ xiǎng xué Zhōngwén · wuh shyahng shweh joong-wun', means: 'I want to study Chinese' } },
      { phrase: { text: '谢谢，再见！', say: 'Xièxie, zàijiàn · shyeh-shyeh, dzigh-jyen', means: 'Thank you, goodbye!' } },
      {
        say: 'In an interview you may get thirty seconds. Say why you started, what you made, how you improved it, and where you are now. Short and true wins.',
        board: {
          title: 'Thirty seconds in an interview',
          lines: [
            'Why: one sentence on what pulled you to Mandarin',
            'What: a 60-second introduction in Mandarin',
            'How: three takes, feedback, fixed tones',
            'Level: beginner, and what you do next',
          ],
        },
      },
      { say: 'To name your level in a standard way: beginner, Novice on the ACTFL scale, or A1 on the European scale. The Chinese proficiency test is called HSK.' },
      {
        lab: {
          title: 'Presenting at the market stall',
          at: 2,
          intro: 'Come to the market stall. Uncle Bao will be your audience. Give him your introduction, from hello to goodbye.',
          steps: [
            { do: 'Greet Uncle Bao: 你好！', see: 'He beams and answers 你好！ Your rising ní carries across the stall.' },
            {
              do: 'Uncle Bao tells you his name, then says: 你呢？',
              ask: 'What is Uncle Bao asking?',
              replies: ['And you?', 'What is this?', 'How much?'],
              right: 0,
              why: 'Nǐ ne? means and you? He is telling you his name and asking for yours.',
            },
            { do: 'Finish with: 很高兴认识你！', see: 'Uncle Bao laughs and answers: 很高兴认识你！ He heard your tones and understood every word.' },
            {
              do: 'Uncle Bao says your Chinese is good',
              ask: 'How do you answer praise simply and warmly?',
              replies: ['Xièxie!', 'Qǐng jìn', 'Duìbuqǐ'],
              right: 0,
              why: 'Xièxie is warm and works everywhere. Duìbuqǐ is sorry, and qǐng jìn is please come in. Many speakers also answer praise modestly, but a simple thank you is always safe.',
            },
            { do: 'Wave and say 再见！', see: 'Uncle Bao waves: “再见！明天见！” Goodbye, see you tomorrow. You have just presented your project.' },
          ],
          record: 'Write one line you are proud of from your introduction.',
          after: 'You introduced yourself, listened, answered and said goodbye in Mandarin. That is a real conversation.',
        },
      },
      { say: 'What next? CHIN 102 gives you your first characters and everyday words. Keep a daily habit: ten to fifteen minutes, out loud, every day.' },
      {
        say: 'A few tools help. Pleco is a dictionary app. Anki makes flashcards, free on computers and Android. A weekly tutor keeps your tones honest.',
        board: {
          title: 'What next',
          lines: [
            'CHIN 102: first characters and everyday words',
            'Daily: ten to fifteen minutes, out loud',
            'Tools: a dictionary app, flashcards, a tutor',
            'Re-record your introduction in a month',
            'A test later: HSK (check its site for levels)',
          ],
        },
      },
      { speak: { text: '我想学中文。', say: 'Wǒ xiǎng xué Zhōngwén · wuh shyahng shweh joong-wun', means: 'I want to study Chinese' } },
      { speak: { text: '很高兴认识你！', say: 'Hěn gāoxìng rènshi nǐ · hun gow-sheeng run-shrr nee', means: 'Nice to meet you!' } },
      { speak: { text: '谢谢，再见！', say: 'Xièxie, zàijiàn · shyeh-shyeh, dzigh-jyen', means: 'Thank you, goodbye!' } },
      {
        check: {
          ask: 'How should you list your Mandarin on a résumé after this project?',
          replies: ['Fluent', 'Native speaker', 'Beginner, with what you actually made and checked', 'Leave it off, always'],
          right: 2,
          why: 'Honest and specific is stronger than a big word. A real project and a real level are things an interviewer can believe.',
        },
      },
      {
        check: {
          ask: 'Where is it safest to share your recording?',
          replies: ['A public post with your name and address', 'Only with the people you chose, by message or private link', 'Any website that will take it', 'Everyone at once'],
          right: 1,
          why: 'You decide who hears it. Keep personal details out, and use a private message or a private link.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your Mandarin. Which answer is best?',
          replies: ['“I am basically fluent.”', '“No comment.”', '“I know every grammar rule.”', '“Why I started, what I made, how I improved it, my level and my next step.”'],
          right: 3,
          why: 'A short true story shows effort and honesty. A claim of fluency can be tested and fail.',
        },
      },
      { translate: { ask: 'Type the pinyin for “I want to study Chinese.”', accept: ['Wǒ xiǎng xué Zhōngwén', 'Wǒ xiǎng xué Zhōngwén.', '我想学中文'], hint: 'Wǒ xiǎng xué …' } },
      { translate: { ask: 'Type the pinyin for “résumé”.', accept: ['jiǎnlì', 'jiǎn lì', '简历'], hint: 'jiǎn + lì' } },
      { listen: { text: '我想学中文。', ask: 'What does he want?', replies: ['To study Chinese', 'To eat', 'To go home'], right: 0, why: 'Wǒ xiǎng xué Zhōngwén: I want to study Chinese. Xiǎng means want to.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'As in an interview: say what you made, how you improved it, and what you will learn next.',
          look: ['recorded', 'tones', 'feedback', 'beginner', 'next'],
          model: 'I recorded a one-minute Mandarin introduction, got feedback from a native speaker, fixed my tones and made a new take. I am a beginner, and next I will learn characters.',
        },
      },
      { say: 'That is the end of CHIN 101. You can say the tones, read pinyin, greet, introduce yourself and learn from a person. Next, CHIN 102 brings characters.' },
    ],
    recap: [
      'Finish with a final take, one folder (script, recording, log, feedback) and a share with your chosen listener.',
      'Share only with people you choose, and keep personal details out.',
      'List your Mandarin honestly: beginner, plus what you actually made and checked.',
      'In an interview: why you started, what you made, how you improved it, your level and what is next.',
    ],
    words: [
      { term: '简历 (jiǎnlì)', means: 'résumé', say: 'jyen-lee' },
      { term: '面试 (miànshì)', means: 'interview', say: 'myen-shrr' },
      { term: '作品 (zuòpǐn)', means: 'a piece of work', say: 'dzwoh-peen' },
      { term: '想 (xiǎng)', means: 'to want to; to think', say: 'shyahng' },
      { term: '继续 (jìxù)', means: 'to continue', say: 'jee-shyew' },
      { term: '水平 (shuǐpíng)', means: 'level; standard', say: 'shway-peeng' },
      { term: '初学者 (chūxuézhě)', means: 'beginner', say: 'choo-shweh-juh' },
      { term: '分享 (fēnxiǎng)', means: 'to share', say: 'fun-shyahng' },
    ],
    homework: {
      deed: 'Finish your introduction, share it and write your résumé line',
      how: '1. Record your final take and listen to it once, front to back. 2. Put the final recording, your marked script, your revision log and the feedback you got into one folder. 3. Send the recording and script to your real listener, and thank them. 4. Write one honest résumé line and a thirty-second interview answer about the project. Keep the folder, the sent message and the two pieces of writing.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A word starts high and drops sharply to the bottom, like a firm “No!” Which tone is it?',
    replies: ['Tone one', 'Tone two', 'Tone three', 'Tone four'],
    right: 3,
    why: 'A sharp fall from the top is tone four, as in mà. Tone one is level and tone two rises.',
  },
  {
    ask: 'Which pinyin syllable is the word for “horse”?',
    replies: ['mā', 'má', 'mǎ', 'mà'],
    right: 2,
    why: 'Horse is mǎ, the low, dipping tone three. Mā is mother, má is hemp and mà is to scold.',
  },
  {
    ask: 'You see 吗 at the end of a sentence. What is it, and how is it said?',
    replies: ['A light, neutral-tone question word', 'A rising question word', 'A strong falling word', 'A high, level word'],
    right: 0,
    why: 'Ma turns a statement into a yes-or-no question, and it is neutral: light and short.',
  },
  {
    ask: 'Which syllable has ü, the sound you make by saying “ee” with your lips rounded?',
    replies: ['nǐ', 'nù', 'něi', 'nǚ'],
    right: 3,
    why: 'Ü is “ee” with rounded lips, as in nǚ, woman. Plain i is not rounded.',
  },
  {
    ask: 'The word for “water” is shui, third tone. Which spelling puts the mark in the right place?',
    replies: ['shǔi', 'shuǐ', 'shuì', 'shuī'],
    right: 1,
    why: 'In ui the mark goes on the second letter: shuǐ. The others are different tones.',
  },
  {
    ask: 'In pinyin, which pair differs by a puff of air, so that the second one makes a strip of paper jump?',
    replies: ['shi / xi', 'ma / mo', 'b / p', 'ni / nü'],
    right: 2,
    why: 'B is held back and p is puffed, like English “spy” and “pie”. The other pairs differ in other ways.',
  },
  {
    ask: 'Which is closest to the sound of q in qī (seven)?',
    replies: ['A hard k, like “kit”', 'A flat, smiling “ch”, like “cheese”', 'ts, like the end of “cats”', 'A curled “sh”, like “shush”'],
    right: 1,
    why: 'Q is a puffed “ch” with the tongue flat behind the lower teeth and the lips spread.',
  },
  {
    ask: 'The word 你好 is written nǐ hǎo. How do you actually say it?',
    replies: ['Both syllables dip low', 'Ní hǎo: the first rises', 'Nī hǎo: the first is level', 'Nì hǎo: the first falls'],
    right: 1,
    why: 'Two third tones in a row: the first becomes a second tone, so you say ní hǎo.',
  },
  {
    ask: 'How do you say “you’re welcome”, 不客气, in pinyin?',
    replies: ['Bú kèqi', 'Bù kèqi', 'Bū kèqi', 'Bǔ kèqi'],
    right: 0,
    why: '不 becomes bú before a fourth tone, so it is bú kèqi.',
  },
  {
    ask: 'How do you say “My name is Lin” in Mandarin?',
    replies: ['Wǒ shì Lin ma', 'Nǐ jiào Lin', 'Lin shì wǒ', 'Wǒ jiào Lin'],
    right: 3,
    why: 'Wǒ jiào, “I am called”, plus your name. Nǐ jiào would be “you are called”.',
  },
  {
    ask: 'The word 老师, lǎoshī, “teacher”, starts with a third tone before a first tone. What does the first syllable do?',
    replies: ['It rises like a second tone', 'It stays low and stops, a half-third', 'It falls sharply', 'It stays high and level'],
    right: 1,
    why: 'Before a first, second or fourth tone, a third tone stays low and does not lift. It is then followed by the high, level shī.',
  },
  {
    ask: 'Pinyin writes 不是 as bú shì. Why does bù become bú here?',
    replies: ['Shì is a first tone', 'Shì is a neutral tone', 'Shì is a fourth tone, and a fall right after a fall is hard to say', 'Because the sentence is a question'],
    right: 2,
    why: 'Before a fourth tone, 不 rises: bú. That keeps the sentence flowing. Before other tones it stays bù.',
  },
  {
    ask: 'How do you say 一下, “a moment”, in qǐng děng yíxià? Xià is a fourth tone.',
    replies: ['yī', 'yǐ', 'yì', 'yí'],
    right: 3,
    why: 'Before a fourth tone, 一 is yí, and pinyin writes the change: yíxià. Before a first, second or third tone it is yì.',
  },
  {
    ask: 'Which word is a rising tone followed by a falling tone?',
    replies: ['míngtiān', 'lǎoshī', 'xuéxiào', 'shàngbān'],
    right: 2,
    why: 'Xué rises and xiào falls. Míngtiān rises then stays high, lǎoshī is low then high, and shàngbān falls then stays high.',
  },
  {
    ask: 'Which sentence means “I am also a student”?',
    replies: ['Wǒ yě shì xuésheng', 'Wǒ shì yě xuésheng', 'Yě wǒ shì xuésheng', 'Wǒ shì xuésheng yě'],
    right: 0,
    why: 'Yě goes right before the verb: wǒ yě shì xuésheng. It never follows the noun or comes before the subject.',
  },
  {
    ask: 'How should you list your Mandarin on a résumé after finishing a beginner project?',
    replies: ['Fluent', 'Native speaker', 'Beginner, with what you actually made and checked', 'Leave it off, always'],
    right: 2,
    why: 'Honest and specific is stronger than a big word. A real project and a true level can be backed up in an interview.',
  },
  {
    ask: 'On a pinyin keyboard you want 西安, Xī’ān. Why do you type xi\'an with an apostrophe?',
    replies: ['To mark a tone', 'To keep xi and an apart, so it is not read as xian', 'To type ü', 'To make capital letters'],
    right: 1,
    why: 'The apostrophe marks where one syllable ends and the next begins. Without it, xian is a different word, 先.',
  },
  {
    ask: 'A guest list shows “Xu Jie” with no tone marks. What is the best way to say it right?',
    replies: ['Say it as it looks in English', 'Skip the name', 'Give the guest an English name', 'Ask the guest, and use the pinyin sounds you know: x with ü, and j'],
    right: 3,
    why: 'Asking shows respect, and the guest can confirm the tones. Your pinyin tells you the sounds, so you only need to check the rest.',
  },
  {
    ask: 'You want to learn from your mistakes in lessons with a tutor. Which habit helps most?',
    replies: ['Writing a log row with what you said, what is better and the rule', 'Recording the lesson without telling the tutor', 'Studying only the night before', 'Never asking questions'],
    right: 0,
    why: 'A specific row you can find again turns a mistake into a rule. Recording without asking is not fair to the tutor.',
  },
  {
    ask: 'You have recorded your one-minute introduction. What is the best next step?',
    replies: ['Post it publicly with your address', 'Delete it and stop', 'Ask one real listener for two things clear and one to fix, tones first, then fix the top three', 'Fix every problem at once'],
    right: 2,
    why: 'A specific request gets feedback you can use, and three fixes are small enough to finish. Keep private details out of anything you share.',
  },
];
