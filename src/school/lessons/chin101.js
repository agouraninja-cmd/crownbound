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
];
