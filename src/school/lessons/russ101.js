// RUSS 101 — First Words & Cyrillic. Professor Vera Ryabinina, the Azbuka Room,
// the Birchwood Pavilion (Manytongues, the Language Campus). The room speaks ru-RU.
// The first Russian class: the 33 letters of Cyrillic in three sittings (the
// friends and false friends; the new shapes; then stress, the way unstressed о
// turns to a and a final voiced consonant goes quiet), and greetings and names.
// The stations: the demonstration table (0), the alphabet blocks with Dasha (1),
// the market kiosk with Aunt Zina (2).
//
// Pronunciation lines ("say") are plain letters an English speaker can read, the
// stressed syllable in capitals: ah eh ee oh oo, kh for х, zh, ts, ch, sh, shch;
// "ih" is the vowel ы. Russian is a language of its own: the letters here are
// the standard ones, stress is marked in capitals in "say" only. Where a word
// is said as it is not spelled (the unstressed о, a final д) the lesson says so.
// Where the learner cannot type Cyrillic, translate steps also take romanization.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'russ101-1',
    title: 'Friends and false friends: А К М О Т Е, then В Н Р С У Х',
    minutes: 13,
    goals: [
      'Read six Cyrillic letters that look and sound like English ones',
      'Read the six false friends: В, Н, Р, С, У and Х',
      'Sound out short Russian words like нос, рот and сок from the letters alone',
    ],
    steps: [
      {
        say: 'Здравствуйте! Welcome to the Azbuka Room and to RUSS 101. I am Professor Ryabinina. Today you start reading Russian.',
        board: {
          title: 'RUSS 101 · Lesson 1: Friends and false friends',
          lines: [
            'Russian is written in the Cyrillic alphabet: 33 letters',
            'Today: twelve of them',
            'Six are friends: А К М О Т Е',
            'Six are false friends: В Н Р С У Х',
          ],
        },
      },
      { say: 'Cyrillic looks like a wall at first. It is not. Learn it in a few days, and you can read signs, menus and metro maps in many countries.' },
      { say: 'Russian is written left to right, like English, with capital letters at the start of a sentence. Good news so far. Now the letters.' },
      {
        say: 'First the friends. These letters look like English ones and sound like them too. Most of them.',
        board: {
          title: 'Friends: same look, same sound',
          lines: [
            'А а = ah, as in “father”        мама',
            'К к = k  ·  М м = m  ·  Т т = t      как, там',
            'О о = oh, when it is stressed    кот',
            'Е е = ye, as in “yes”            тема',
          ],
        },
      },
      { phrase: { text: 'мама', say: 'MAH-mah', means: 'mom' } },
      { phrase: { text: 'кот, там, как', say: 'koht, tahm, kahk', means: 'a cat, there, how' } },
      { say: 'The odd one is Е. It does not say plain “eh.” It says “yeh,” like the start of “yes.” So тема, “theme,” is TYEH-mah.' },
      { speak: { text: 'мама, кот, там', say: 'MAH-mah, koht, tahm', means: 'mom, a cat, there' } },
      {
        check: {
          ask: 'Which of these says “tam,” meaning “there”?',
          replies: ['кот', 'там', 'как'],
          right: 1,
          why: 'т-а-м is t, ah, m: tahm. кот is koht, and как is kahk.',
        },
      },
      {
        say: 'Now the trouble makers. These six look like English letters and say something different. Russians call them false friends.',
        board: {
          title: 'False friends: look English, sound Russian',
          lines: [
            'В в = v        вот (here it is)',
            'Н н = n   нос (nose)   ·   Р р = r   рот (mouth)',
            'С с = s        сок (juice)',
            'У у = oo, as in “food”      рука (hand)',
            'Х х = kh                     хор (choir)',
          ],
        },
      },
      { say: 'Why the false friends? Cyrillic was built largely on the Greek alphabet, and is named for Saint Cyril. Some shapes are cousins of ours, not twins.' },
      { say: 'Read it twice. В is a v. Н is an n. Р is an r, a quick tap of the tongue. С is an s, never a k. The word сок is “sok,” juice.' },
      { say: 'The У is the oo of “food,” so рука is roo-KAH. And Х is a strong breath from the back of the mouth, like the ch in Bach or Scottish “loch.”' },
      { phrase: { text: 'нос, рот, сок, вот', say: 'nohs, roht, sohk, voht', means: 'nose, mouth, juice, here it is' } },
      { phrase: { text: 'рука, хор', say: 'roo-KAH, khohr', means: 'a hand, a choir' } },
      { speak: { text: 'нос, рот, сок', say: 'nohs, roht, sohk', means: 'nose, mouth, juice' } },
      { speak: { text: 'рука, хор, вот', say: 'roo-KAH, khohr, voht', means: 'a hand, a choir, here it is' } },
      {
        check: {
          ask: 'A friend reads the word РОТ aloud as “pot.” What do you tell her?',
          replies: ['She is right: Р is a P', 'It is “rot”: Р is an r', 'It is “hot”: the Р is an H'],
          right: 1,
          why: 'Р is r. рот is “roht,” a mouth. The false friends are the whole trick of this lesson.',
        },
      },
      { say: 'You already know a lot of Russian! Мама, кот and там are ordinary Russian words, and Russians say вот a hundred times a day. Now to practice.' },
      {
        lab: {
          title: 'Sorting the alphabet blocks',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha is sorting them into words. Read each word the way she lays it out.',
          steps: [
            { do: 'Read the blocks К-О-Т', see: 'K, oh, t: koht. A cat. All three blocks are friends, so you read them just as they look.' },
            {
              do: 'Read the blocks Н-О-С',
              ask: 'What word is on the blocks?',
              replies: ['hos', 'nos', 'pos'],
              right: 1,
              why: 'Н is an n and С is an s. нос is “nohs,” a nose. Reading Н as an English H is the classic first mistake.',
            },
            { do: 'Read the blocks Р-О-Т', see: 'R, oh, t: roht. A mouth. Dasha taps the Р and says: “Not a P. Tap your tongue once: r.”' },
            {
              do: 'Read the blocks В-О-Т',
              ask: 'How do you say it?',
              replies: ['boht', 'voht', 'woht'],
              right: 1,
              why: 'В is a v. вот is “voht,” “here it is.” Russians say it all day long as they hand you something.',
            },
            { do: 'Read the blocks Х-О-Р', see: 'Kh, oh, r: khohr. A choir. Breathe out roughly from the back of the mouth, as if fogging a window. Dasha laughs: “Molodets!” Well done.' },
          ],
          record: 'Write the six false friends, each with its English look-alike and its real sound.',
          after: 'Six friends and six false friends. You can already read a handful of real words. That is a real start.',
        },
      },
      {
        say: 'Here is your first twelve on one board. Copy it into your notebook and say each one aloud.',
        board: {
          title: 'Your first twelve letters',
          lines: [
            'Friends: А = ah · К = k · М = m · О = oh · Т = t · Е = ye',
            'False friends: В = v · Н = n · Р = r · С = s',
            'У = oo · Х = kh',
            'нос = nohs · рот = roht · сок = sohk · вот = voht',
            'мама · кот · там · как · тема · рука · хор',
          ],
        },
      },
      { translate: { ask: 'Write in Cyrillic: the word read “koht” (a cat).', accept: ['кот', 'kot'], hint: 'All three letters look just like English ones.' } },
      { translate: { ask: 'Write in Cyrillic: the word read “nohs” (a nose).', accept: ['нос', 'nos'], hint: 'The first letter looks like an H and the last like a C.' } },
      {
        listen: {
          text: 'рот',
          ask: 'Which word did you hear?',
          replies: ['нос — nose', 'рот — mouth', 'сок — juice'],
          right: 1,
          why: 'You heard a tapped r, then oh, then t: roht, a mouth. нос starts with n, and сок with s.',
        },
      },
      {
        explain: {
          ask: 'Explain why you cannot read Russian by guessing from how the letters look. Give two examples.',
          look: ['false', 'В', 'Н', 'Р', 'С'],
          model: 'Six letters look like English ones but say something else: В is v, Н is n, Р is r, С is s, У is oo and Х is kh. So нос is “nos,” not “hoc.”',
        },
      },
      { pause: 'Вопросы? Any questions about the letters? Ask me — hold V to talk, or type it.' },
      { say: 'Read every Cyrillic word you meet this week, even on packages. Your eyes learn fast. Next time: twenty-one more letters, and they are easier.' },
    ],
    recap: [
      'Cyrillic has 33 letters, read left to right. A, К, М, Т, О say ah, k, m, t, oh; Е says ye.',
      'Six false friends: В is v, Н is n, Р is r, С is s, У is oo and Х is kh.',
      'Read letter by letter: нос is nohs, рот is roht, сок is sohk, вот is voht.',
      'Say вот to hand something over: it means “here it is.”',
    ],
    words: [
      { term: 'мама', means: 'mom', say: 'MAH-mah' },
      { term: 'кот', means: 'a cat (male)', say: 'koht' },
      { term: 'там', means: 'there', say: 'tahm' },
      { term: 'как', means: 'how', say: 'kahk' },
      { term: 'тема', means: 'a theme, a topic', say: 'TYEH-mah' },
      { term: 'нос', means: 'nose', say: 'nohs' },
      { term: 'рот', means: 'mouth', say: 'roht' },
      { term: 'сок', means: 'juice', say: 'sohk' },
      { term: 'вот', means: 'here it is', say: 'voht' },
      { term: 'рука', means: 'hand, arm', say: 'roo-KAH' },
      { term: 'хор', means: 'choir', say: 'khohr' },
      { term: 'вот, там', means: 'here it is, there', say: 'voht, tahm' },
    ],
    homework: {
      deed: 'Make twelve letter cards and read them aloud, then read seven words',
      how: 'Write the twelve letters from today (А К М О Т Е В Н Р С У Х) on twelve cards, one per card, and the sound on the back. Shuffle, say the sound of each, flip to check, and re-deal the misses until you get all twelve right. Then read aloud: мама, кот, там, как, нос, рот, сок. Ten minutes is enough.',
      link: 'https://en.wikipedia.org/wiki/Russian_alphabet',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'russ101-2',
    title: 'New shapes: Б Г Д Ж З И Й Л П Ф Ц Ч Ш Щ Э Ю Я Ё ы ь ъ',
    minutes: 14,
    goals: [
      'Read the rest of the Cyrillic alphabet: 21 more letters',
      'Say the hissing sounds ж, ц, ч, ш and щ, and the vowels э, ю, я and ё',
      'Read signs and labels such as хлеб, чай, сыр and огурцы',
    ],
    steps: [
      {
        say: 'Привет! Last time you learned twelve letters. Today you finish the alphabet. Twenty-one letters sounds like a lot, but most are easy.',
        board: {
          title: 'RUSS 101 · Lesson 2: New shapes',
          lines: [
            'Four groups: easy ones, hissers, more vowels, silent signs',
            'Easy: Б Г Д З Л П Ф И',
            'Hissers: Ж Ц Ч Ш Щ',
            'More vowels: Э Ю Я Ё ы  ·  the short y: Й  ·  signs: ь ъ',
          ],
        },
      },
      {
        say: 'Group one. New shapes, but sounds you already know. Б is b, Г is g, Д is d, З is z, Л is l, П is p, Ф is f and И is ee.',
        board: {
          title: 'Easy ones: new shapes, familiar sounds',
          lines: [
            'Б б = b  банк        Г г = g  газ',
            'Д д = d  дом         З з = z  зонт (umbrella)',
            'Л л = l  лук (onion)  П п = p  папа',
            'Ф ф = f  фото        И и = ee, as in “machine”   кино',
          ],
        },
      },
      { phrase: { text: 'банк, дом, папа', say: 'bahnk, dohm, PAH-pah', means: 'a bank, a house, dad' } },
      { phrase: { text: 'фото, кино, лук', say: 'FOH-tah, kee-NOH, look', means: 'a photo, the cinema, an onion' } },
      { say: 'Watch Г and Д. They are not G and D shapes. Г looks like an upside-down L. Д has little feet, like a house on stilts.' },
      { speak: { text: 'банк, дом, папа', say: 'bahnk, dohm, PAH-pah', means: 'a bank, a house, dad' } },
      {
        say: 'Group two. The hissers. Five letters that make a hushing sound, and you will love them, because they never change.',
        board: {
          title: 'The hissers',
          lines: [
            'Ж ж = zh, like “measure”          жук (beetle)',
            'Ц ц = ts, like “cats”             цирк (circus)',
            'Ч ч = ch, like “church”           чек (receipt)',
            'Ш ш = sh, like “shut”             шок (shock)',
            'Щ щ = long soft sh: “fresh cheese”   щи (cabbage soup)',
          ],
        },
      },
      { phrase: { text: 'жук, чек, шок', say: 'zhook, chek, shohk', means: 'a beetle, a receipt, shock' } },
      { phrase: { text: 'цирк', say: 'tsirk', means: 'a circus' } },
      { say: 'Ш and Щ look alike: Щ is Ш with a little tail, made longer and softer. Ц has a tail too. Say “fresh cheese” fast: shch.' },
      { speak: { text: 'жук, чек, шок', say: 'zhook, chek, shohk', means: 'a beetle, a receipt, shock' } },
      { say: 'A tidy rule: Ж, Ц and Ш are always firm, and Ч and Щ are always soft. They never change, whatever vowel follows.' },
      {
        check: {
          ask: 'Which letter is the “zh” of the English word “measure”?',
          replies: ['З', 'Ш', 'Ж'],
          right: 2,
          why: 'Ж is zh, Ш is sh and З is z. The shapes help: Ж looks like a bug, and жук means a beetle.',
        },
      },
      {
        say: 'Group three. More vowels, and Й. Э is a plain eh. Ю, Я and Ё are yoo, yah and yoh. Й is a short y, as in “boy.”',
        board: {
          title: 'More vowels, the short y, and ы',
          lines: [
            'Э э = eh, as in “met”              это (this is)',
            'Ю ю = yoo  юг (south)    Я я = ya  я (I)',
            'Ё ё = yo, always stressed       ёж (hedgehog)',
            'Й й = a short y, as in “boy”      чай (tea), мой (my)',
            'ы = “ih,” a back vowel            мы (we), сын (son)',
          ],
        },
      },
      { say: 'Я, Ё, Ю and Е are paired with а, о, у and э. They are the same vowel with a y in front. Ё is almost always printed as plain Е, as in books and news.' },
      { phrase: { text: 'это, я, мы', say: 'EH-tah, yah, mih', means: 'this is, I, we' } },
      { phrase: { text: 'чай, мой, юг', say: 'chigh, moy, yook', means: 'tea, my, the south' } },
      { say: 'The sound ы has no English letter. Say “ee,” then pull your tongue straight back. It is a short, flat “ih.” It never starts a word.' },
      { speak: { text: 'мы, сын', say: 'mih, sihn', means: 'we, a son' } },
      {
        say: 'Two silent signs. The soft sign, ь, has no sound: it softens the letter before it, as in день, day. The hard sign, ъ, is rare.',
        board: {
          title: 'Two silent signs',
          lines: [
            'ь  soft sign: no sound, it softens the letter before it',
            '    день (day)  ·  мать (mother)',
            'ъ  hard sign: rare; a tiny break between a prefix and a root',
            '    объём (volume)',
          ],
        },
      },
      {
        check: {
          ask: 'You read the word ЦИРК aloud. What is the first sound?',
          replies: ['ch, as in “church”', 'ts, as in “cats”', 'k, as in “kite”'],
          right: 1,
          why: 'Ц is ts. Ч is ch and К is k. The word is “tsirk,” a circus; Russians actually say its и like ы, a flat ih.',
        },
      },
      { say: 'Notice something. Russian spelling is far more regular than English. Learn the letters and the stress rules, and you can say almost any word.' },
      {
        lab: {
          title: 'Reading the kiosk signs',
          at: 2,
          intro: 'Come over to the market kiosk. Aunt Zina keeps a sign above every jar. Read each one aloud. You know every letter.',
          steps: [
            { do: 'Read the sign ХЛЕБ', see: 'Kh, l, ye, b: khlyep. Bread. The last б sounds like п, a rule you get in Lesson 3. Aunt Zina: «Да, хлеб!»' },
            {
              do: 'Read the sign ЧАЙ',
              ask: 'How do you say it?',
              replies: ['kigh', 'khigh', 'chigh'],
              right: 2,
              why: 'Ч is ch and Й is the short y that finishes the “igh” sound. чай is “chigh”: tea.',
            },
            { do: 'Read the sign СЫР', see: 'S, ih, r: sihr. Cheese. That ы is the flat vowel with no English letter; keep your tongue back.' },
            {
              do: 'Read the jar ОГУРЦЫ',
              ask: 'Which letter makes the “ts” in ah-goor-TSIH?',
              replies: ['Ч', 'Ц', 'Щ'],
              right: 1,
              why: 'Ц is ts, as in cats. Ч is ch and Щ is a long soft sh. огурцы are cucumbers, the kind Aunt Zina pickles.',
            },
            { do: 'Read the sign МЁД', see: 'M, yo, d: myot. Honey. Again the last д sounds like т. Aunt Zina taps the jar: «Вот, мёд.»' },
          ],
          record: 'Write the five hissing letters with the English sound each one makes.',
          after: 'You just read a whole market stall. That is the alphabet, nearly done. The rest is practice.',
        },
      },
      { translate: { ask: 'Write in Cyrillic: the word read “dohm” (a house).', accept: ['дом', 'dom'], hint: 'The first letter has little feet, like a house.' } },
      { translate: { ask: 'Write in Cyrillic: the word read “chek” (a receipt).', accept: ['чек', 'chek'], hint: 'It starts with the letter for ch and ends with a friend.' } },
      {
        listen: {
          text: 'цирк',
          ask: 'Which word did you hear?',
          replies: ['чек — receipt', 'цирк — circus', 'шок — shock'],
          right: 1,
          why: 'You heard ts at the start: tsirk, a circus. чек starts with ch and шок with sh.',
        },
      },
      {
        note: {
          prompt: 'Write the 21 new letters in your notebook, in the four groups, with a Russian word for each hisser.',
          example: 'Hissers: Ж zh жук · Ц ts цирк · Ч ch чек · Ш sh шок · Щ shch щи',
        },
      },
      { pause: 'Вопросы? Any questions on the letters? Ask me — hold V to talk, or type it.' },
      { say: 'Count them: 33 letters, and you have met every one. Handwriting you can leave for later. Next time we give the words their music.' },
    ],
    recap: [
      'Easy letters: Б b, Г g, Д d, З z, Л l, П p, Ф f, И ee. The hissers: Ж zh, Ц ts, Ч ch, Ш sh, Щ long soft shch.',
      'More vowels: Э eh, Ю yoo, Я ya, Ё yo (always stressed). Й is a short y. ы is a flat “ih.”',
      'ь softens the letter before it; ъ is a rare hard sign. Neither has a sound.',
      'You can now read every Russian letter: хлеб, чай, сыр, мёд, огурцы.',
    ],
    words: [
      { term: 'да', means: 'yes', say: 'dah' },
      { term: 'дом', means: 'house, home', say: 'dohm' },
      { term: 'банк', means: 'bank', say: 'bahnk' },
      { term: 'фото', means: 'photo', say: 'FOH-tah' },
      { term: 'кино', means: 'cinema', say: 'kee-NOH' },
      { term: 'чек', means: 'receipt', say: 'chek' },
      { term: 'чай', means: 'tea', say: 'chigh' },
      { term: 'мы', means: 'we', say: 'mih' },
      { term: 'я', means: 'I', say: 'yah' },
      { term: 'мой', means: 'my', say: 'moy' },
      { term: 'мать', means: 'mother', say: 'maht' },
      { term: 'день', means: 'day', say: 'dyen' },
      { term: 'цирк', means: 'circus', say: 'tsirk' },
      { term: 'жук', means: 'beetle', say: 'zhook' },
    ],
    homework: {
      deed: 'Read ten Russian words that are really English words in Cyrillic',
      how: 'Many Russian words are borrowed. Read each aloud and guess the meaning: банк, парк, кафе, такси, футбол, кофе, пицца, компьютер, телефон, ресторан. Then write each in Cyrillic from memory. Remember Е, Ё, Ю and Я have a y in them. Ten words is a good ten minutes.',
      link: 'https://en.wikipedia.org/wiki/Russian_alphabet',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'russ101-3',
    title: 'Stress, and how unstressed “о” turns to “a”: молоко',
    minutes: 13,
    goals: [
      'Find and say the stressed syllable of a Russian word',
      'Read unstressed о as a short a, and unstressed е as a short ee',
      'Say a final б, в, г, д, ж or з as its quiet partner п, ф, к, т, ш or с',
    ],
    steps: [
      {
        say: 'Добрый день! Today Russian gets its music. Every Russian word has one stressed syllable, and the vowels around it change.',
        board: {
          title: 'RUSS 101 · Lesson 3: Stress and vowels',
          lines: [
            'Every word has one stressed syllable',
            'Stress is not marked in normal Russian text',
            'Unstressed о sounds like a, unstressed е like ee',
            'A final б в г д ж з goes quiet: хлеб = khlyep',
          ],
        },
      },
      { say: 'English has stress too: PHOtograph, phoTOgraphy. In Russian it is even more important, because it changes how the vowels sound.' },
      { say: 'Russian stress can fall on any syllable, and it is not written. A dictionary marks it with an accent mark. You learn it with the word.' },
      {
        say: 'Take молоко, milk. It has three о’s, and only one of them says oh. The stress is on the last syllable: mah-lah-KOH.',
        board: {
          title: 'Unstressed О is a short “a”',
          lines: [
            'молоко = mah-lah-KOH   (milk)',
            'вода = vah-DAH   (water)',
            'хорошо = khah-rah-SHOH   (good, well)',
            'город = GOH-raht   (a city)',
            'Москва = mahsk-VAH   (Moscow)',
          ],
        },
      },
      { phrase: { text: 'молоко', say: 'mah-lah-KOH', means: 'milk' } },
      { phrase: { text: 'вода', say: 'vah-DAH', means: 'water' } },
      { say: 'The stressed vowel is clear and a little longer. The unstressed ones shrink: the о right before the stress becomes a lazy ah, and the rest a weak uh.' },
      { speak: { text: 'молоко, вода', say: 'mah-lah-KOH, vah-DAH', means: 'milk, water' } },
      {
        check: {
          ask: 'Which syllable of молоко carries the stress?',
          replies: ['мо', 'ло', 'ко'],
          right: 2,
          why: 'The last one: mah-lah-KOH. The first two о’s are unstressed, so they say a, not oh.',
        },
      },
      {
        say: 'Now unstressed е. It is also weaker. It becomes a short ee, as in the middle of “machine.” So река, a river, is ree-KAH.',
        board: {
          title: 'Unstressed Е is a short “ee”',
          lines: [
            'река = ree-KAH   (a river)',
            'язык = yee-ZIHK   (a language, a tongue)',
            'but stressed Е is “ye”: тема = TYEH-mah',
          ],
        },
      },
      { say: 'Yes, you will say the о as an a while still writing an о. Russians do it all day long, and they spell the word the same way every time.' },
      { phrase: { text: 'река, язык', say: 'ree-KAH, yee-ZIHK', means: 'a river, a language' } },
      { say: 'One more rule. At the end of a word, the voiced consonants go quiet. Хлеб, bread, ends with б, but you say khlyep, a p.' },
      { say: 'You may ask why Russians spell it with the voiced letter. Because the word grows: друг is drook, but друга, “of a friend,” is DROO-gah.' },
      {
        say: 'Pairs: б becomes п, в becomes ф, г becomes к, д becomes т, ж becomes ш and з becomes с. You still write the voiced one.',
        board: {
          title: 'The quiet end',
          lines: [
            'б → п    хлеб = khlyep     в → ф    лев = lyef',
            'г → к    друг = drook      д → т    сад = saht',
            'ж → ш    нож = nohsh       з → с    газ = gahs',
            'City: город ends in д, so GOH-raht',
          ],
        },
      },
      { phrase: { text: 'друг, сад, город', say: 'drook, saht, GOH-raht', means: 'a friend, a garden, a city' } },
      { speak: { text: 'хлеб, друг, сад', say: 'khlyep, drook, saht', means: 'bread, a friend, a garden' } },
      { speak: { text: 'хорошо, Москва, город', say: 'khah-rah-SHOH, mahsk-VAH, GOH-raht', means: 'good, Moscow, a city' } },
      {
        check: {
          ask: 'The word друг means “friend.” How does the last letter sound?',
          replies: ['droog', 'drook', 'drog'],
          right: 1,
          why: 'A final г goes quiet and sounds like к: drook. Spell it with г, say it with к.',
        },
      },
      {
        say: 'Last, stress can change the meaning. Замок with the stress on the first syllable is a castle. With the stress on the last, a lock.',
        board: {
          title: 'Stress changes the word',
          lines: [
            'зАмок = ZAH-mahk   (a castle)',
            'замОк = zah-MOHK   (a lock)',
            'мУка = MOO-kah   (torment)',
            'мукА = moo-KAH   (flour)',
            'The capital shows the stress',
          ],
        },
      },
      {
        lab: {
          title: 'Word cards with the stress marked',
          at: 0,
          intro: 'Come over to the demonstration table. I have word cards with the stress written as a capital letter. Say each one as it is printed.',
          steps: [
            { do: 'Read the card молокО', see: 'mah-lah-KOH. Two weak о’s, then one strong one. Say the first two short and lazy, like “ah,” not “oh.”' },
            {
              do: 'Read the card хорошО',
              ask: 'How many о’s of хорошо say “oh”?',
              replies: ['None of them', 'One, the last', 'All three'],
              right: 1,
              why: 'khah-rah-SHOH. Only the stressed о, the last, says oh. The other two shrink to a.',
            },
            { do: 'Read the card река', see: 'ree-KAH. The unstressed е is a short ee, not ye. A river.' },
            { do: 'Read the card зАмок', see: 'ZAH-mahk. Stress on the first syllable, and the second о shrinks to a weak uh. A castle.' },
            {
              do: 'Turn it over: замОк',
              ask: 'Where does the stress go for a door lock?',
              replies: ['The first syllable', 'The second syllable'],
              right: 1,
              why: 'замОк is zah-MOHK. The stress moves to the end and the meaning changes: a lock, not a castle.',
            },
            {
              do: 'Read the card сад',
              ask: 'How does the last letter sound?',
              replies: ['sahd', 'saht', 'sahk'],
              right: 1,
              why: 'A final д goes quiet and sounds like т: saht, a garden.',
            },
          ],
          record: 'Write the three rules of this lesson in your own words, with one Russian example each.',
          after: 'That is the music of Russian: stressed vowels strong, the others weak, and the quiet end. You will hear it everywhere now.',
        },
      },
      { translate: { ask: 'Write in Cyrillic: the word read “vah-DAH” (water).', accept: ['вода', 'voda', 'vada'], hint: 'The spelling has an о, even though you say a.' } },
      { translate: { ask: 'Write in Cyrillic: the word read “mah-lah-KOH” (milk).', accept: ['молоко', 'moloko', 'malako'], hint: 'Spell all three vowels with о.' } },
      {
        listen: {
          text: 'молоко',
          ask: 'What did you hear?',
          replies: ['milk', 'water', 'good, well'],
          right: 0,
          why: 'mah-lah-KOH is milk. Water is вода (vah-DAH), and “good” is хорошо (khah-rah-SHOH).',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what happens to the letter о when it is not stressed, and give a word.',
          look: ['stress', 'a', 'молоко', 'weak'],
          model: 'An unstressed о is weak and sounds like a short a. In молоко only the last о, which is stressed, says oh: mah-lah-KOH.',
        },
      },
      { pause: 'Вопросы? Any questions about the stress? Ask me — hold V to talk, or type it.' },
      { say: 'When you learn a new word, learn its stress with it. Try mouthing the word with a capital on the stressed vowel and Russians will understand you.' },
    ],
    recap: [
      'Every Russian word has one stressed syllable. It is not written; learn it with the word.',
      'Unstressed о sounds like a short a (молоко, mah-lah-KOH). Unstressed е sounds like a short ee (река).',
      'A final б, в, г, д, ж or з sounds like п, ф, к, т, ш or с: хлеб is “khlyep.”',
      'Stress can change a word: зАмок is a castle, замОк a lock.',
    ],
    words: [
      { term: 'молоко', means: 'milk', say: 'mah-lah-KOH' },
      { term: 'вода', means: 'water', say: 'vah-DAH' },
      { term: 'хорошо', means: 'good, well', say: 'khah-rah-SHOH' },
      { term: 'Москва', means: 'Moscow', say: 'mahsk-VAH' },
      { term: 'город', means: 'city, town', say: 'GOH-raht' },
      { term: 'река', means: 'river', say: 'ree-KAH' },
      { term: 'язык', means: 'language; tongue', say: 'yee-ZIHK' },
      { term: 'хлеб', means: 'bread', say: 'khlyep' },
      { term: 'друг', means: 'friend (a man)', say: 'drook' },
      { term: 'сад', means: 'garden', say: 'saht' },
      { term: 'нож', means: 'knife', say: 'nohsh' },
      { term: 'газ', means: 'gas', say: 'gahs' },
    ],
    homework: {
      deed: 'Mark the stress in ten Russian words and check each in a dictionary',
      how: 'Take ten words from Lessons 1 to 3, such as молоко, вода, хорошо, город, река, хлеб, друг, сад, Москва and тема. Say each aloud, guessing the stress, and mark it with a capital letter. Then look each up on Wiktionary, which shows the stress with an accent mark and has a recording for many words. Score yourself.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'russ101-4',
    title: 'Greetings and names: Здравствуйте, Привет, Меня зовут …',
    minutes: 13,
    goals: [
      'Greet a stranger formally and a friend casually, at any hour',
      'Say your name and ask someone else’s with Меня зовут … and Как вас зовут?',
      'Be polite: thank, please, sorry and goodbye',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you use your Cyrillic for something human: hello, my name is, nice to meet you, thank you, goodbye.',
        board: {
          title: 'RUSS 101 · Lesson 4: Greetings and names',
          lines: [
            'Formal: Здравствуйте · casual: Привет',
            'My name is …: Меня зовут …',
            'Your name? Как вас зовут?',
            'Thank you, please, sorry, goodbye',
          ],
        },
      },
      { say: 'Russian has two words for “you.” Вы is polite, and it is also “you all.” Ты is for friends, family and children. When unsure, use вы.' },
      {
        say: 'Hello, formal: Здравствуйте. It is hard to say and easy to learn. The first в is silent: ZDRAST-vooy-tyeh. Привет is casual.',
        board: {
          title: 'Hello',
          lines: [
            'Здравствуйте = ZDRAST-vooy-tyeh (formal)',
            'Привет = pree-VYET (casual)',
            'Доброе утро = DOH-brah-yeh OO-trah (good morning)',
            'Добрый день = DOH-brih dyen (good day)',
            'Добрый вечер = DOH-brih VYEH-cheer (good evening)',
          ],
        },
      },
      { phrase: { text: 'Здравствуйте!', say: 'ZDRAST-vooy-tyeh', means: 'Hello! (formal)' } },
      { phrase: { text: 'Привет!', say: 'pree-VYET', means: 'Hi! (casual)' } },
      { say: 'Здравствуйте comes from an old wish for health: you are wishing the other person to be well. A fine thing to say to a stranger.' },
      { speak: { text: 'Здравствуйте!', say: 'ZDRAST-vooy-tyeh', means: 'Hello! (formal)' } },
      { say: 'By the hour: Доброе утро until about noon, Добрый день in the afternoon, Добрый вечер from early evening. At bedtime: Спокойной ночи.' },
      {
        check: {
          ask: 'You are meeting your new landlady, who is much older than you. Which greeting fits?',
          replies: ['Привет!', 'Здравствуйте!', 'Пока!'],
          right: 1,
          why: 'Strangers and older people get the polite form: Здравствуйте. Привет is for friends, and пока is a casual “bye.”',
        },
      },
      {
        say: 'Now your name. Меня зовут Вера. It literally says “they call me Vera.” Say it with your name at the end.',
        board: {
          title: 'My name is …',
          lines: [
            'Меня зовут Вера.  = mee-NYAH zah-VOOT VYEH-rah',
            'Как вас зовут?  = kahk vahs zah-VOOT (formal)',
            'Как тебя зовут?  = kahk tee-BYAH zah-VOOT (casual)',
            'Очень приятно.  = OH-chyen pree-YAHT-nah',
          ],
        },
      },
      { phrase: { text: 'Меня зовут Вера.', say: 'mee-NYAH zah-VOOT VYEH-rah', means: 'My name is Vera.' } },
      { phrase: { text: 'Как вас зовут?', say: 'kahk vahs zah-VOOT', means: 'What is your name? (formal)' } },
      { speak: { text: 'Меня зовут Вера.', say: 'mee-NYAH zah-VOOT VYEH-rah', means: 'My name is Vera.' } },
      { say: 'After names comes “Очень приятно,” pleased to meet you. Notice the unstressed rule: the е of меня sounds like ee, mee-NYAH.' },
      { phrase: { text: 'Очень приятно.', say: 'OH-chyen pree-YAHT-nah', means: 'Nice to meet you.' } },
      { say: 'A full Russian name has three parts: a first name, a name from the father, and a surname. Меня зовут and your first name is enough for now.' },
      {
        check: {
          ask: 'Someone asks “Как дела?” Which answer fits?',
          replies: ['Меня зовут Вера.', 'Хорошо, спасибо. А вы?', 'Здравствуйте!'],
          right: 1,
          why: 'Как дела? asks how things are, so you answer Хорошо, спасибо and ask back. Меня зовут answers a name question.',
        },
      },
      {
        say: 'Then, how are you? Как дела? Literally “how are things?” Answer хорошо, спасибо, and send it back with А вы? Easy.',
        board: {
          title: 'How are you?',
          lines: [
            'Как дела? = kahk dee-LAH (how are things?)',
            'Хорошо, спасибо. = khah-rah-SHOH, spah-SEE-bah',
            'А вы? / А ты? = ah vih / ah tih (and you?)',
            'Пожалуйста = pah-ZHAH-loo-stah (please; you’re welcome)',
            'Извините = eez-vee-NEE-tyeh (excuse me, sorry)',
          ],
        },
      },
      { say: 'Two small words to keep: да is yes and нет is no. Russians often answer a question with just да, or with a firm нет, and nothing more.' },
      { say: 'The word пожалуйста has three jobs: please, you’re welcome, and “here you go.” Say it whenever you ask for or hand over something.' },
      { speak: { text: 'Хорошо, спасибо. А вы?', say: 'khah-rah-SHOH, spah-SEE-bah. ah vih', means: 'Fine, thanks. And you?' } },
      {
        lab: {
          title: 'At the kiosk with Aunt Zina',
          at: 2,
          intro: 'Come over to the kiosk. Aunt Zina will greet you. Answer her in Russian, and choose the right words.',
          steps: [
            {
              do: 'Listen to «Здравствуйте! Что вы хотите?»',
              ask: 'She is a stranger and older. How do you greet her back?',
              replies: ['Привет!', 'Здравствуйте!', 'Пока!'],
              right: 1,
              why: 'Здравствуйте, the polite hello. Aunt Zina asked, “What would you like?” You will answer that question in RUSS 103.',
            },
            {
              do: 'Hear «Как вас зовут?»',
              ask: 'Which reply says “My name is Alex”?',
              replies: ['Меня зовут Алекс.', 'Как вас зовут, Алекс?', 'Очень приятно, Алекс.'],
              right: 0,
              why: 'Меня зовут + your name. Как вас зовут asks the question, and Очень приятно is what you say after.',
            },
            { do: 'Say «Очень приятно»', see: 'Aunt Zina smiles and says: «Мне тоже. А я Зина.» Me too. I am Zina. She sets a loaf on the counter.' },
            {
              do: 'Take the bread. She says «Пожалуйста.»',
              ask: 'What does пожалуйста mean here?',
              replies: ['Goodbye', 'I am sorry', 'Here you go'],
              right: 2,
              why: 'Handing something over, пожалуйста is “here you go.” It also means please, and, after спасибо, you’re welcome. You answer спасибо.',
            },
            {
              do: 'Say goodbye to Aunt Zina',
              ask: 'Which goodbye is polite for an older stranger?',
              replies: ['Пока', 'До свидания', 'Привет'],
              right: 1,
              why: 'До свидания is the polite goodbye. Пока is casual, between friends. Привет is only hello.',
            },
          ],
          record: 'Write a three-line introduction you could say tomorrow: hello, your name, nice to meet you.',
          after: 'You greeted someone, told her your name and thanked her, all in Russian. That is a real conversation.',
        },
      },
      { translate: { ask: 'Write in Russian: Hello (formal)', accept: ['Здравствуйте', 'zdravstvuyte', 'zdravstvuite', 'zdravstvujte', 'zdrastvuyte', 'zdrastvuite'], hint: 'Start with the letter З. The first в is silent in speech but written.' } },
      { translate: { ask: 'Write in Russian: Thank you', accept: ['Спасибо', 'spasibo'], hint: 'Starts with с and ends in -ибо.' } },
      { translate: { ask: 'Write in Russian: My name is Anna.', accept: ['Меня зовут Анна.', 'menya zovut anna', 'menia zovut anna'], hint: 'Меня зовут + the name.' } },
      {
        listen: {
          text: 'Как вас зовут?',
          ask: 'What did she ask?',
          replies: ['What is your name?', 'How are you?', 'Where are you from?'],
          right: 0,
          why: 'Как вас зовут? is “What is your name?” (formal). Как дела? would be “How are you?”.',
        },
      },
      {
        listen: {
          text: 'До свидания!',
          ask: 'What did you hear?',
          replies: ['Thank you', 'Goodbye', 'Excuse me'],
          right: 1,
          why: 'До свидания, dah svee-DAH-nee-yah, is “goodbye”: literally “until we see each other.”',
        },
      },
      {
        explain: {
          ask: 'Explain when to use Здравствуйте and when to use Привет, and what Меня зовут … means.',
          look: ['formal', 'friends', 'вы', 'name'],
          model: 'Здравствуйте is the polite hello for strangers and older people; Привет is casual, for friends. Меня зовут Вера means “my name is Vera.”',
        },
      },
      { pause: 'Вопросы? Any questions about greeting people? Ask me — hold V to talk, or type it.' },
      { say: 'Say hello out loud to someone today, even your cat. Next class, RUSS 102, you build real sentences with he, she, my and I have.' },
    ],
    recap: [
      'Formal hello: Здравствуйте. Casual: Привет. Then Доброе утро, Добрый день and Добрый вечер by the hour.',
      'My name is …: Меня зовут … Ask: Как вас зовут? (formal) or Как тебя зовут? (casual).',
      'Очень приятно: nice to meet you. Как дела? Хорошо, спасибо. А вы? keeps the talk going.',
      'Спасибо thanks, пожалуйста please and you’re welcome, извините sorry, До свидания goodbye, Пока bye.',
    ],
    words: [
      { term: 'здравствуйте', means: 'hello (formal)', say: 'ZDRAST-vooy-tyeh' },
      { term: 'привет', means: 'hi (casual)', say: 'pree-VYET' },
      { term: 'добрый день', means: 'good day', say: 'DOH-brih dyen' },
      { term: 'меня зовут', means: 'my name is', say: 'mee-NYAH zah-VOOT' },
      { term: 'как вас зовут?', means: 'what is your name? (formal)', say: 'kahk vahs zah-VOOT' },
      { term: 'очень приятно', means: 'nice to meet you', say: 'OH-chyen pree-YAHT-nah' },
      { term: 'как дела?', means: 'how are things?', say: 'kahk dee-LAH' },
      { term: 'спасибо', means: 'thank you', say: 'spah-SEE-bah' },
      { term: 'пожалуйста', means: 'please; you’re welcome', say: 'pah-ZHAH-loo-stah' },
      { term: 'до свидания', means: 'goodbye', say: 'dah svee-DAH-nee-yah' },
      { term: 'пока', means: 'bye (casual)', say: 'pah-KAH' },
      { term: 'извините', means: 'excuse me; sorry', say: 'eez-vee-NEE-tyeh' },
      { term: 'спокойной ночи', means: 'good night', say: 'spah-KOY-nigh NOH-chee' },
      { term: 'да, нет', means: 'yes, no', say: 'dah, nyet' },
    ],
    homework: {
      deed: 'Record yourself introducing yourself in Russian three times',
      how: 'Write a short introduction: Здравствуйте! Меня зовут … Очень приятно. Как дела? Хорошо, спасибо. А вы? Say it aloud three times, then record it on your phone as a voice memo. Play it back and listen for the stress and the unstressed о, then record once more. Say it to a friend if you can.',
      link: 'https://forvo.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'russ101-5',
    title: 'Reading longer words: ресторан, компьютер, метро',
    minutes: 12,
    goals: [
      'Read a long Russian word by finding its syllables and sounding out each letter',
      'Recognize the borrowed words you can already read, and their stress',
      'Spot the false cousins: words that look English but mean something else',
    ],
    steps: [
      {
        say: 'Здравствуйте! Welcome to Unit 2, Practice. You have the whole alphabet. Now we make your reading steady, with longer and harder words.',
        board: {
          title: 'RUSS 101 · Lesson 5: Reading longer words',
          lines: [
            'Unit 2 is practice: same skills, harder words',
            'Today: borrowed words, ресторан, компьютер, метро',
            'A method for any long word',
            'And the false cousins: магазин is not a magazine',
          ],
        },
      },
      { say: 'Russian borrowed thousands of words from other languages. Кофе, такси, метро, парк. If you can read the letters, you already know the word.' },
      { say: 'Why so many? New things arrived with their names: technology, food, sport. Russian spells them with its own letters and says them with its own sounds.' },
      {
        say: 'Here is my method for a long word. I used it on every unfamiliar station name when I was a conductor. Four steps, always in this order.',
        board: {
          title: 'How to read a long word',
          lines: [
            '1. Count the vowel letters: one vowel, one syllable',
            '2. Sound out each letter, left to right',
            '3. Put the stress where the word says (learn it with it)',
            '4. Shrink the unstressed о to “ah” and е to “ee”',
          ],
        },
      },
      { say: 'The vowel letters are а, е, ё, и, о, у, ы, э, ю and я. Ресторан has three: ре-сто-ран, three syllables. The ь and ъ are not vowels.' },
      { phrase: { text: 'кофе, такси, метро', say: 'KOH-fyeh, tahk-SEE, mee-TROH', means: 'coffee, a taxi, the subway' } },
      { phrase: { text: 'парк, футбол, телефон', say: 'pahrk, foot-BOHL, tee-lee-FOHN', means: 'a park, soccer, a telephone' } },
      { say: 'Watch your old false friends. In ресторан the Р is an r, the С is an s and the Н is an n. Read it slowly: rees-tah-RAHN.' },
      { say: 'Read with your finger under the word, and slowly. Slow becomes smooth, and smooth becomes fast. Do not guess the ending before you get there.' },
      {
        say: 'Here is a set with the stress marked by a capital letter. Notice that the stress is not where an English speaker would put it.',
        board: {
          title: 'Stress is learned with the word',
          lines: [
            'ресторАн = rees-tah-RAHN  (restaurant)',
            'студЕнт = stoo-DYENT  (student)',
            'компьЮтер = kahm-PYOO-tyer  (computer)',
            'университЕт = oo-nee-veer-see-TYET  (university)',
            'ь is silent here: it only softens the п',
          ],
        },
      },
      { speak: { text: 'ресторан, студент', say: 'rees-tah-RAHN, stoo-DYENT', means: 'a restaurant, a student' } },
      {
        check: {
          ask: 'How many syllables does компьютер have?',
          replies: ['Two', 'Three', 'Four'],
          right: 1,
          why: 'Count the vowel letters: о, ю, е. That is three: ком-пью-тер. The ь has no sound of its own, so it is not a syllable.',
        },
      },
      { say: 'The usual mistake is to read the word the English way. It is mee-TROH, not MET-roh, and tahk-SEE, not TAK-see. Say the Russian stress.' },
      { phrase: { text: 'университет, компьютер', say: 'oo-nee-veer-see-TYET, kahm-PYOO-tyer', means: 'a university, a computer' } },
      { speak: { text: 'университет, компьютер', say: 'oo-nee-veer-see-TYET, kahm-PYOO-tyer', means: 'a university, a computer' } },
      { speak: { text: 'кофе, такси, метро', say: 'KOH-fyeh, tahk-SEE, mee-TROH', means: 'coffee, a taxi, the subway' } },
      {
        say: 'Now the traps. Some Russian words look like English ones and mean something else. Linguists call them false cousins. You will meet these soon.',
        board: {
          title: 'False cousins',
          lines: [
            'магазин = mah-gah-ZEEN = a shop (not a magazine)',
            'журнал = zhoor-NAHL = a magazine',
            'фамилия = fah-MEE-lee-yah = a last name (not a family)',
            'Look it up before you trust a look-alike',
          ],
        },
      },
      { phrase: { text: 'магазин, фамилия', say: 'mah-gah-ZEEN, fah-MEE-lee-yah', means: 'a shop, a last name' } },
      {
        check: {
          ask: 'You see the word МАГАЗИН on a street sign. What is it?',
          replies: ['A magazine stand', 'A shop', 'A garage'],
          right: 1,
          why: 'магазин is a shop of any kind. A magazine is журнал. A look-alike is a hint, never proof.',
        },
      },
      {
        check: {
          ask: 'How do you read the letter С in такси?',
          replies: ['k, as in “cat”', 's, as in “sun”', 'ts, as in “cats”'],
          right: 1,
          why: 'С is a false friend: it says s. So такси is tahk-SEE. The ts sound is a different letter, Ц.',
        },
      },
      {
        lab: {
          title: 'Dasha’s word cards',
          at: 1,
          intro: 'Come over to the alphabet blocks. Dasha has laid out long words on cards. Use the four steps on each one.',
          steps: [
            { do: 'Read the cards КОФЕ and ТАКСИ', see: 'KOH-fyeh and tahk-SEE. Dasha taps the first о of кофе: stressed, so it is a real oh. Two borrowed words, easy to read.' },
            {
              do: 'Read the card РЕСТОРАН',
              ask: 'Which syllable carries the stress?',
              replies: ['рес', 'то', 'ран'],
              right: 2,
              why: 'The last: rees-tah-RAHN. The о in the middle is unstressed, so it says ah, and the first е says ee.',
            },
            {
              do: 'Read the card МЕТРО',
              ask: 'How does the first е sound?',
              replies: ['ye, as in “yes”', 'ee, a short weak sound', 'eh, as in “met”'],
              right: 1,
              why: 'It is unstressed, so it shrinks to a short ee: mee-TROH. The stress is on the о at the end.',
            },
            {
              do: 'Read the card ФАМИЛИЯ',
              ask: 'What does it mean?',
              replies: ['A family', 'A last name', 'A famous person'],
              right: 1,
              why: 'фамилия is a last name. Dasha laughs: “A false cousin! Family is семья.” Look-alikes are the oldest trap in a new language.',
            },
          ],
          record: 'Write the four steps for reading a long word, then use them on телефон.',
          after: 'Four steps, and you read words with five and six letters. That is how every long word is built: small pieces you know.',
        },
      },
      { say: 'To check yourself, say a word, then hear a native speaker say it on Wiktionary or Forvo. Compare the stress first: a wrong stress sounds foreign.' },
      { translate: { ask: 'Write in Cyrillic: the word read “tahk-SEE” (a taxi).', accept: ['такси', 'taksi'], hint: 'It starts with т and ends with the vowel и.' } },
      { translate: { ask: 'Write in Cyrillic: the word read “pahrk” (a park).', accept: ['парк', 'park'], hint: 'Starts with П. The third letter is the false friend Р.' } },
      {
        listen: {
          text: 'университет',
          ask: 'What did you hear?',
          replies: ['A university', 'A library', 'A market'],
          right: 0,
          why: 'oo-nee-veer-see-TYET: a university. You can read this one at a glance now.',
        },
      },
      {
        note: {
          prompt: 'Write your four steps for a long word in your own words, then use them on the word компьютер.',
          example: '1. Count vowels. 2. Sound out each letter. 3. Learn the stress. 4. Shrink the unstressed о and е.',
        },
      },
      { pause: 'Вопросы? Any questions about long words or the false cousins? Ask me — hold V to talk, or type it.' },
      { say: 'Read every long Cyrillic word you meet this week, even if you do not know it. Reading comes before meaning. Next time we look at hard and soft sounds.' },
    ],
    recap: [
      'To read a long word: count the vowel letters, sound out each letter, learn the stress, and shrink unstressed о to ah and е to ee.',
      'Many Russian words are borrowed: кофе, такси, метро, парк, футбол, телефон, университет, компьютер.',
      'Stress is learned with the word: студЕнт, ресторАн, университЕт.',
      'Look-alikes can fool you: магазин is a shop and фамилия a last name.',
    ],
    words: [
      { term: 'кофе', means: 'coffee', say: 'KOH-fyeh' },
      { term: 'такси', means: 'taxi', say: 'tahk-SEE' },
      { term: 'метро', means: 'subway, metro', say: 'mee-TROH' },
      { term: 'парк', means: 'park', say: 'pahrk' },
      { term: 'ресторан', means: 'restaurant', say: 'rees-tah-RAHN' },
      { term: 'университет', means: 'university', say: 'oo-nee-veer-see-TYET' },
      { term: 'компьютер', means: 'computer', say: 'kahm-PYOO-tyer' },
      { term: 'футбол', means: 'soccer', say: 'foot-BOHL' },
      { term: 'телефон', means: 'telephone', say: 'tee-lee-FOHN' },
      { term: 'студент', means: 'student (a man)', say: 'stoo-DYENT' },
      { term: 'магазин', means: 'shop, store', say: 'mah-gah-ZEEN' },
      { term: 'фамилия', means: 'last name', say: 'fah-MEE-lee-yah' },
    ],
    homework: {
      deed: 'Find ten borrowed words in Russian and mark syllables and stress',
      how: '1. Open a Russian news site, for example BBC Russian, and scan the headlines. 2. Find ten words you can read that sound like English or another language you know. 3. For each, write the word, the number of syllables, your guess at the stress, and the meaning. 4. Look each one up on Wiktionary and fix your stress marks. 5. Keep the page: it is your first Russian word list.',
      link: 'https://www.bbc.com/russian',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'russ101-6',
    title: 'Hard and soft: ы and и, ь, ё and ъ in real words',
    minutes: 13,
    goals: [
      'Tell apart the hard vowels (а, о, у, э, ы) and their soft partners (я, ё, ю, е, и)',
      'Say a soft sign at the end of a word, as in день and соль',
      'Remember that ж and ш turn a written и into ih and a written ё into o',
    ],
    steps: [
      {
        say: 'Привет! Last time you read long words. Today we fix the sounds that learners get wrong most often: the hard and soft pairs.',
        board: {
          title: 'RUSS 101 · Lesson 6: Hard and soft',
          lines: [
            'Five hard vowels: а о у э ы',
            'Their soft partners: я ё ю е и',
            'The soft sign ь, and the hard sign ъ',
            'ж and ш are always hard',
          ],
        },
      },
      { say: 'Russian vowels come in pairs. The first of a pair leaves the consonant hard. The second softens it, with a little y in front.' },
      {
        say: 'A meaning can hang on this. A hard vowel after a letter, or a soft one: the word changes. Say these pairs aloud and feel the difference.',
        board: {
          title: 'Hard and soft pairs',
          lines: [
            'ы / и:  был = bihl (was)    бил = beel (hit)',
            'у / ю:  лук = look (onion)   люк = lyook (a hatch)',
            'о / ё:  нос = nohs (nose)    нёс = nyohs (carried)',
            'а / я:  and э / е work the same way',
          ],
        },
      },
      { phrase: { text: 'был, бил', say: 'bihl, beel', means: 'was, hit' } },
      { phrase: { text: 'лук, люк', say: 'look, lyook', means: 'an onion, a hatch' } },
      { say: 'For ы, say ee, then pull your tongue back. For и, keep it forward and smile. A beginner says the two alike; a Russian hears two words.' },
      { speak: { text: 'был, бил', say: 'bihl, beel', means: 'was, hit' } },
      {
        check: {
          ask: 'Which word is “onion,” with a hard у?',
          replies: ['люк', 'лук', 'лик'],
          right: 1,
          why: 'лук is look, an onion. люк, with the soft ю, is lyook, a hatch. The soft vowel adds a y.',
        },
      },
      {
        say: 'Now the soft sign. It has no sound, but it matters: it tells you to lift the middle of your tongue toward your palate, as if adding a tiny y.',
        board: {
          title: 'The soft sign ь',
          lines: [
            'день = dyen (day)    соль = sohl (salt)',
            'мать = maht (mother)  (a tiny y at the end)',
            'It is never at the start of a word',
            'It makes the letter before it soft',
          ],
        },
      },
      { say: 'Check yourself like this. Whisper the word with a hand under your chin. For a soft sound you feel your tongue rise toward the roof of your mouth.' },
      { phrase: { text: 'день, соль, мать', say: 'dyen, sohl, maht', means: 'a day, salt, a mother' } },
      { say: 'Write the ь every time. A missing soft sign is a spelling mistake, and said hard the word sounds like a foreigner’s.' },
      { say: 'Next, the hard sign. It is rare. It sits after a prefix, before я, е, ё or ю, and makes a tiny break: подъезд, a building entrance, pahd-YEZD.' },
      { speak: { text: 'подъезд', say: 'pahd-YEZD', means: 'a building entrance' } },
      {
        say: 'A rule that surprises everyone. Ж and Ш are always hard, whatever follows. So an и after them says ih, and a ё says plain o, not yo.',
        board: {
          title: 'After ж and ш',
          lines: [
            'жизнь = zhihzn  (life)   · и says ih',
            'машина = mah-SHIH-nah  (a car)',
            'жёлтый = ZHOHL-tihy  (yellow)   · ё says o',
            'чистый = CHEE-stihy  (clean)   · after ч it is ee',
          ],
        },
      },
      { say: 'A warning about real texts. Books and news print ё as plain е, so жёлтый looks like желтый. Learn the ё words as whole words, with their stress.' },
      { say: 'And Ч and Щ are always soft. After them an и stays ee, as in чистый, clean. In spelling, you write и, never ы, after ж, ш, ч and щ.' },
      { phrase: { text: 'жизнь, машина, жёлтый', say: 'zhihzn, mah-SHIH-nah, ZHOHL-tihy', means: 'life, a car, yellow' } },
      { speak: { text: 'машина, жёлтый, чистый', say: 'mah-SHIH-nah, ZHOHL-tihy, CHEE-stihy', means: 'a car, yellow, clean' } },
      {
        check: {
          ask: 'How do you say the second syllable of машина, “car”?',
          replies: ['SHEE', 'SHIH', 'SHYEE'],
          right: 1,
          why: 'After ш, the written и says ih: mah-SHIH-nah. Ш is always hard, so it never makes the vowel soft.',
        },
      },
      {
        check: {
          ask: 'What is the difference between нос and нёс?',
          replies: ['None, it is one word', 'нёс is soft: nyohs, “carried”', 'нёс has a silent sign'],
          right: 1,
          why: 'нос is nohs, a nose. нёс is nyohs: the ё is the soft partner of о, with a y in front. Ё is always stressed.',
        },
      },
      {
        lab: {
          title: 'Hard and soft word cards',
          at: 0,
          intro: 'Come to the demonstration table. I have pairs of word cards. Hear each pair, then choose what you heard.',
          steps: [
            {
              do: 'Hear the card мыл, then мил',
              ask: 'Which one starts with the hard vowel ы?',
              replies: ['мыл, mihl', 'мил, meel'],
              right: 0,
              why: 'мыл is mihl, “washed,” with the hard ы. мил is meel, “dear, nice,” with the soft и.',
            },
            { do: 'Read the card ДЕНЬ', see: 'dyen. The soft sign makes the н soft: lift your tongue at the end. A day. Without the ь the word would be ден, a different sound.' },
            {
              do: 'Read the card ЖЁЛТЫЙ',
              ask: 'How is the ё said after ж?',
              replies: ['yo, as in “yoga”', 'o, plain', 'ee'],
              right: 1,
              why: 'Ж is always hard, so ё says plain o: ZHOHL-tihy. Yellow, as the card.',
            },
            { do: 'Read the card ПОДЪЕЗД', see: 'pahd-YEZD. The hard sign keeps the д apart from the е: a little pause. Notice that the stress falls on the e, not on the first syllable.' },
          ],
          record: 'Write three pairs of words that differ only in the hard or soft vowel.',
          after: 'Hard and soft is the heart of Russian sound. Once you hear it, you hear it everywhere.',
        },
      },
      { translate: { ask: 'Write in Cyrillic: the word read “dyen” (a day).', accept: ['день', 'den', 'dyen'], hint: 'Four letters, ending in the silent soft sign.' } },
      { translate: { ask: 'Write in Cyrillic: the word read “sohl” (salt).', accept: ['соль', 'sol'], hint: 'It starts with the false friend С and ends in ь.' } },
      {
        listen: {
          text: 'жёлтый',
          ask: 'What did you hear?',
          replies: ['Yellow', 'Clean', 'Green'],
          right: 0,
          why: 'ZHOHL-tihy is yellow. You heard the plain o after ж. Clean is чистый, with ee.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the soft sign does, and what happens to и and ё after ж and ш.',
          look: ['soft', 'ж', 'ш', 'ih', 'o'],
          model: 'The soft sign has no sound; it softens the letter before it, as in день. After ж and ш, which are always hard, a written и says ih and a ё says o.',
        },
      },
      { pause: 'Вопросы? Any questions about hard and soft? Ask me — hold V to talk, or type it.' },
      { say: 'This week, whisper pairs of words and listen to your own tongue. Your homework is a pair list. Next time we read the signs on a street.' },
    ],
    recap: [
      'Five hard vowels (а о у э ы) have soft partners (я ё ю е и), which add a y: был and бил, лук and люк.',
      'The soft sign ь has no sound; it softens the letter before it: день, соль. The hard sign ъ is rare: подъезд.',
      'Ж and ш are always hard: a written и says ih (машина) and ё says o (жёлтый).',
      'Ч and щ are always soft, so и after them stays ee (чистый). After ж, ш, ч and щ, write и, never ы.',
    ],
    words: [
      { term: 'был', means: 'was (a man)', say: 'bihl' },
      { term: 'бил', means: 'hit, beat', say: 'beel' },
      { term: 'лук', means: 'onion', say: 'look' },
      { term: 'люк', means: 'hatch, manhole', say: 'lyook' },
      { term: 'день', means: 'day', say: 'dyen' },
      { term: 'соль', means: 'salt', say: 'sohl' },
      { term: 'мать', means: 'mother', say: 'maht' },
      { term: 'жизнь', means: 'life', say: 'zhihzn' },
      { term: 'машина', means: 'car, machine', say: 'mah-SHIH-nah' },
      { term: 'жёлтый', means: 'yellow', say: 'ZHOHL-tihy' },
      { term: 'чистый', means: 'clean', say: 'CHEE-stihy' },
      { term: 'подъезд', means: 'building entrance', say: 'pahd-YEZD' },
    ],
    homework: {
      deed: 'Record and compare six hard and soft word pairs',
      how: '1. Write six pairs of words from this lesson, such as был and бил, лук and люк, нос and нёс. 2. Record yourself saying each pair on your phone. 3. Look up each word on Wiktionary and listen to the recording, which many entries have. 4. Compare. Where do you sound different? 5. Write one sentence on the pair that was hardest, and say it again.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'russ101-7',
    title: 'Reading signs and shop fronts out loud',
    minutes: 12,
    goals: [
      'Read common signs: аптека, продукты, касса, остановка, открыто, закрыто',
      'Say a voiced letter as its unvoiced partner before a voiceless sound, as in автобус',
      'Read an unknown word aloud with confidence, without stopping for its meaning',
    ],
    steps: [
      {
        say: 'Здравствуйте! A street in Russia speaks in capital letters. Today we read shop fronts and signs, the fastest place to practice.',
        board: {
          title: 'RUSS 101 · Lesson 7: Signs and shop fronts',
          lines: [
            'Signs are in capitals: АПТЕКА, ПРОДУКТЫ, КАССА',
            'ОТКРЫТО = open · ЗАКРЫТО = closed',
            'One more sound rule: в before т says f',
            'Read first. Meaning can wait.',
          ],
        },
      },
      { say: 'Signs are the easiest real Russian. They use short nouns, with no verbs, no endings to worry about, and the picture is the place around them.' },
      { say: 'The pharmacy sign is аптека, a very common word. Stressed е says ye, so ahp-TYEH-kah. The grocery shop says продукты, and it ends in ih.' },
      {
        say: 'Here is a walk down a street. Read each sign slowly: letter by letter, then as a word. You know all of these letters.',
        board: {
          title: 'On the street',
          lines: [
            'АПТЕКА = ahp-TYEH-kah  (pharmacy)',
            'ПРОДУКТЫ = prah-DOOK-tih  (groceries)',
            'КАССА = KAH-sah  (cash desk)',
            'БАНК · ПОЧТА · РЫНОК · МУЗЕЙ',
            'ПОЧТА = POHCH-tah  ·  РЫНОК = RIH-nahk',
          ],
        },
      },
      { phrase: { text: 'аптека, продукты, касса', say: 'ahp-TYEH-kah, prah-DOOK-tih, KAH-sah', means: 'a pharmacy, groceries, a cash desk' } },
      { phrase: { text: 'почта, рынок, музей', say: 'POHCH-tah, RIH-nahk, moo-ZYEY', means: 'a post office, a market, a museum' } },
      { speak: { text: 'аптека, продукты, касса', say: 'ahp-TYEH-kah, prah-DOOK-tih, KAH-sah', means: 'a pharmacy, groceries, a cash desk' } },
      { say: 'At a kiosk or a station you often see a queue and a sign above the window. Read the sign first, then ask. That order saves you a lot of embarrassment.' },
      { say: 'Do not worry about unknown words. Even if you do not know рынок means a market, you can still say it, and a Russian will understand you.' },
      {
        say: 'One new sound rule here, a cousin of the quiet end. Next to another consonant, a letter takes on the voicing of the sound that follows it.',
        board: {
          title: 'Voicing follows the next sound',
          lines: [
            'автобус = ahf-TOH-boos  (a bus): в before т says f',
            'вокзал = vahg-ZAHL  (a station): к before з says g',
            'A voiced letter goes quiet before a voiceless one,',
            'and a quiet one goes voiced before a voiced one',
            'Spelling stays the same. Only your voice changes.',
          ],
        },
      },
      { phrase: { text: 'автобус, вокзал', say: 'ahf-TOH-boos, vahg-ZAHL', means: 'a bus, a train station' } },
      { speak: { text: 'автобус, вокзал', say: 'ahf-TOH-boos, vahg-ZAHL', means: 'a bus, a train station' } },
      {
        check: {
          ask: 'How do you say the first two letters of автобус, “bus”?',
          replies: ['av', 'ahf', 'aw'],
          right: 1,
          why: 'The в comes before the voiceless т, so it goes quiet and says f: ahf-TOH-boos. The same thing happens to a final б, г or д.',
        },
      },
      {
        say: 'Two more signs you will see all the time. ОТКРЫТО is open, and ЗАКРЫТО is closed. They sit on every shop door, and a kiosk window.',
        board: {
          title: 'Open and closed',
          lines: [
            'ОТКРЫТО = aht-KRIH-tah  (open)',
            'ЗАКРЫТО = zah-KRIH-tah  (closed)',
            'Both end in -ыто: hard ы, then т',
            'ОСТОРОЖНО = ah-stah-ROHZH-nah  (careful)',
          ],
        },
      },
      { phrase: { text: 'открыто, закрыто', say: 'aht-KRIH-tah, zah-KRIH-tah', means: 'open, closed' } },
      { say: 'On the metro you will also hear осторожно, careful. A friendly warning in a thousand places: ah-stah-ROHZH-nah.' },
      { speak: { text: 'осторожно', say: 'ah-stah-ROHZH-nah', means: 'careful' } },
      {
        check: {
          ask: 'A shop door says ЗАКРЫТО. Should you push the door?',
          replies: ['Yes, it says open', 'No, it says closed', 'It says a price'],
          right: 1,
          why: 'ЗАКРЫТО is zah-KRIH-tah, closed. ОТКРЫТО, with от-, is open. The prefixes за- and от- do the work.',
        },
      },
      {
        lab: {
          title: 'The kiosk’s signs',
          at: 2,
          intro: 'Come to the kiosk. Aunt Zina has hung every sign on her window. Read each one aloud before you choose.',
          steps: [
            { do: 'Read the sign ПРОДУКТЫ', see: 'prah-DOOK-tih. Groceries. The unstressed о of the first syllable shrinks to ah. The last letter is the flat ih, with no English letter.' },
            {
              do: 'Read the sign КАССА',
              ask: 'Where would you pay?',
              replies: ['At the КАССА', 'At the ПОЧТА', 'At the ВОКЗАЛ'],
              right: 0,
              why: 'касса is the cash desk: KAH-sah. Почта is the post office and вокзал a train station.',
            },
            {
              do: 'Read the sign ОТКРЫТО',
              ask: 'It is half past six. The sign says ОТКРЫТО. What does it say?',
              replies: ['The shop is closed', 'The shop is open', 'The shop is for sale'],
              right: 1,
              why: 'ОТКРЫТО is open. Aunt Zina’s window says it from morning until the kiosk closes.',
            },
            { do: 'Read the sign АВТОБУС', see: 'ahf-TOH-boos. The в says f before т. Aunt Zina nods: «Правильно!» Right! She likes a careful reader.' },
          ],
          record: 'Write four signs you read, how each is said, and what it means.',
          after: 'You read a street. The next time you are in front of Cyrillic, you will not look away: you will read it.',
        },
      },
      { say: 'Look at what you just did: you read the letters, said the word aloud, then used the place to guess the meaning. That is how a traveler reads.' },
      { translate: { ask: 'Write in Cyrillic: the word read “ahp-TYEH-kah” (a pharmacy).', accept: ['аптека', 'apteka'], hint: 'It starts with а and ends in -ека.' } },
      { translate: { ask: 'Write in Cyrillic: the word read “aht-KRIH-tah” (open).', accept: ['открыто', 'otkryto'], hint: 'It starts with the prefix от- and has the flat vowel ы.' } },
      {
        listen: {
          text: 'закрыто',
          ask: 'What does the sign say?',
          replies: ['Open', 'Closed', 'Careful'],
          right: 1,
          why: 'zah-KRIH-tah is closed. Open is aht-KRIH-tah, and careful is ah-stah-ROHZH-nah.',
        },
      },
      {
        note: {
          prompt: 'Write in your own words how a в is said before т, and give автобус as your example.',
          example: 'A voiced letter next to a voiceless one goes quiet: в becomes f, so автобус is ahf-TOH-boos.',
        },
      },
      { say: 'Here is the routine for an unknown sign. Read it aloud, notice where it hangs, then look it up later and add it to your word list.' },
      { pause: 'Вопросы? Any questions about signs or the sound rule? Ask me — hold V to talk, or type it.' },
      { say: 'Practice with real streets. Next time we turn to something personal: your own name, written in Cyrillic.' },
    ],
    recap: [
      'Signs are capital letters: АПТЕКА, ПРОДУКТЫ, КАССА, ПОЧТА, РЫНОК, ВОКЗАЛ, АВТОБУС.',
      'ОТКРЫТО is open, ЗАКРЫТО is closed, ОСТОРОЖНО is careful.',
      'Before a voiceless sound a voiced letter goes quiet: автобус is ahf-TOH-boos.',
      'Read first, understand later: you can say a word you do not know.',
    ],
    words: [
      { term: 'аптека', means: 'pharmacy', say: 'ahp-TYEH-kah' },
      { term: 'продукты', means: 'groceries', say: 'prah-DOOK-tih' },
      { term: 'касса', means: 'cash desk, ticket window', say: 'KAH-sah' },
      { term: 'почта', means: 'post office', say: 'POHCH-tah' },
      { term: 'рынок', means: 'market', say: 'RIH-nahk' },
      { term: 'музей', means: 'museum', say: 'moo-ZYEY' },
      { term: 'автобус', means: 'bus', say: 'ahf-TOH-boos' },
      { term: 'вокзал', means: 'train station', say: 'vahg-ZAHL' },
      { term: 'открыто', means: 'open', say: 'aht-KRIH-tah' },
      { term: 'закрыто', means: 'closed', say: 'zah-KRIH-tah' },
      { term: 'осторожно', means: 'careful', say: 'ah-stah-ROHZH-nah' },
    ],
    homework: {
      deed: 'Take a virtual walk down a Russian street and read eight signs',
      how: '1. Open an online map with street-level views (Yandex Maps panoramas or Google Street View, whichever covers your street) and move along a main street of a Russian city, such as Tverskaya Street in Moscow. 2. Stop at eight signs and shop fronts. 3. For each, write the Cyrillic, how you say it, and your guess at the meaning. 4. Check your guesses on Wiktionary. 5. Say all eight aloud once more and save the list.',
      link: 'https://www.google.com/maps',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'russ101-8',
    title: 'Your name in Cyrillic, and other people’s',
    minutes: 12,
    goals: [
      'Write your own first name in Cyrillic and say it the way a Russian would',
      'Choose э, дж, ай and эй to spell English sounds that Russian lacks',
      'Introduce yourself with your Cyrillic name and spell it for someone else',
    ],
    steps: [
      {
        say: 'Привет! Your first self-introduction used the name Вера. Today you write your own name in Cyrillic. It is practice and a small gift to yourself.',
        board: {
          title: 'RUSS 101 · Lesson 8: Your name in Cyrillic',
          lines: [
            'Write names by sound, not by English spelling',
            'Дэн, Майк, Кейт, Эмма, Сара, Джон, Алекс',
            'Why э? Why дж? Why ай?',
            'Then: introduce yourself and spell it',
          ],
        },
      },
      { say: 'The rule is simple. Russians write a foreign name the way it sounds to them, in Russian letters. Spell by ear, not by the English spelling.' },
      { say: 'Why bother? People write your name from the way you spell it, at hotels, schools and on forms. A clear Cyrillic spelling means fewer mistakes.' },
      {
        say: 'Some English sounds have a Russian letter, and some do not. Here is your toolkit for the sounds you need most.',
        board: {
          title: 'Toolkit for English sounds',
          lines: [
            'j as in John → дж  (Джон)',
            'long i → ай  (Майк);  long a → эй or ей  (Кейт)',
            'hard e after д, т, н, с, з → э  (Дэн, Сэм)',
            'no th, w or h: pick the nearest letter',
          ],
        },
      },
      { phrase: { text: 'Дэн, Сэм, Эмма', say: 'dehn, sehm, EH-mah', means: 'Dan, Sam, Emma' } },
      { phrase: { text: 'Джон, Майк, Кейт', say: 'dzhohn, mike, kayt', means: 'John, Mike, Kate' } },
      { say: 'Why Дэн and not Ден? Because е softens the д: ден would sound like dyen. The letter э keeps it hard, as in Dan. That is the lesson 6 rule again.' },
      { speak: { text: 'Дэн, Сэм, Эмма', say: 'dehn, sehm, EH-mah', means: 'Dan, Sam, Emma' } },
      {
        check: {
          ask: 'Which spelling is right for the English name “Dan”?',
          replies: ['Ден', 'Дэн', 'Дан'],
          right: 1,
          why: 'Дэн. The letter э keeps the д hard, like an English d. Ден would say dyen, and Дан would say dahn.',
        },
      },
      { phrase: { text: 'Иван, Мария', say: 'ee-VAHN, mah-REE-yah', means: 'Ivan, Maria (Russian names)' } },
      { say: 'Russian names are ordinary words too. Read Иван as ee-VAHN, with the stress at the end, and Мария as mah-REE-yah, with the stress on the и.' },
      { say: 'The name Alex works the same way. Алекс, ah-LYEKS, with the stress on е. Anna is Анна, just as written, AH-nah, and Sara is Сара.' },
      { phrase: { text: 'Алекс, Анна, Сара', say: 'ah-LYEKS, AH-nah, SAH-rah', means: 'Alex, Anna, Sara' } },
      { say: 'Do not spell by English letters. The final e of Mike is silent in English, so Russian has no letter for it. Write Майк, not Мике. Spell by ear.' },
      {
        say: 'A few more. English h does not exist in Russian, so Russians use г or х: Harry is Гарри. Th becomes т or с. J, as you saw, is дж.',
        board: {
          title: 'More names',
          lines: [
            'Harry = Гарри  (h becomes г)',
            'Jessica = Джессика  (ж is zh, дж is j)',
            'Thomas = Томас  (th becomes т)',
            'Ben = Бен · Tim = Тим · Mark = Марк',
          ],
        },
      },
      { speak: { text: 'Меня зовут Дэн.', say: 'mee-NYAH zah-VOOT dehn', means: 'My name is Dan.' } },
      {
        check: {
          ask: 'You write Джессика for “Jessica.” What does the first sound come from?',
          replies: ['The letter ж alone', 'The pair дж', 'The letter ч'],
          right: 1,
          why: 'дж is d plus zh, which makes the English j. The letter ж alone is zh, as in measure, and ч is ch.',
        },
      },
      {
        say: 'Now spell your name aloud to someone. Russians often ask: «Как пишется?» How is it written? Say your name, then read out the letters.',
        board: {
          title: 'Spelling your name',
          lines: [
            'Как пишется ваше имя?  = how is your name written?',
            'Дэн: дэ, э, эн  (three letters)',
            'Say the letters, then say the name again',
            'Меня зовут Дэн. Очень приятно.',
          ],
        },
      },
      { speak: { text: 'Меня зовут Кейт. Очень приятно.', say: 'mee-NYAH zah-VOOT kayt. OH-chyen pree-YAHT-nah', means: 'My name is Kate. Nice to meet you.' } },
      { say: 'One last check. Read your name back as a Russian would, letter by letter. If it sounds right to you, and to a Russian, it is right.' },
      {
        lab: {
          title: 'Dasha’s name blocks',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha will lay out names. Choose the correct Cyrillic spelling for each one.',
          steps: [
            { do: 'Read the blocks К-Е-Й-Т', see: 'kayt. The pair ей says ay, as in Kate. Dasha adds a ribbon: “Кейт is a good English-Russian name.”' },
            {
              do: 'Find a block set for “Mike”',
              ask: 'Which spelling is right?',
              replies: ['Мике', 'Майк', 'Мик'],
              right: 1,
              why: 'Майк. The pair ай is the long i of Mike, and к ends it. Мик would be a short i, as in “Mick.”',
            },
            {
              do: 'Find a block set for “John”',
              ask: 'Which letters start it?',
              replies: ['ж', 'дж', 'ч'],
              right: 1,
              why: 'дж, as in Джон. A single ж is zh, a softer sound with no d in front.',
            },
            { do: 'Read the blocks Г-А-Р-Р-И', see: 'GAH-ree. Harry. English h does not exist, so Russians use г; the doubled р is still one rolled r. Dasha grins: “Гарри Поттер.”' },
          ],
          record: 'Write your own first name in Cyrillic, how it is said, and one note on how you chose each letter.',
          after: 'Names are the best test of what you know: sound, letters and the hard and soft pairs, all at once.',
        },
      },
      { translate: { ask: 'Write in Cyrillic: the name read “dehn” (Dan).', accept: ['Дэн', 'den', 'dehn'], hint: 'The middle letter is э. It keeps the д hard.' } },
      { translate: { ask: 'Write in Russian: My name is Kate.', accept: ['Меня зовут Кейт.', 'menya zovut keyt', 'menia zovut keit', 'menya zovut kate'], hint: 'Меня зовут + the name. The name uses ей for ay.' } },
      {
        listen: {
          text: 'Меня зовут Джон.',
          ask: 'What name did you hear?',
          replies: ['Don', 'John', 'Sean'],
          right: 1,
          why: 'Джон: dzhohn. The first sound is dzh, the English j. Don would start with a plain д.',
        },
      },
      {
        note: {
          prompt: 'Write your own name in Cyrillic as best you can, and say which letters you were unsure of.',
          example: 'My name is Kate: К-е-й-т. I was unsure about the ending, whether the й is right.',
        },
      },
      { pause: 'Вопросы? Any questions about writing names? Ask me — hold V to talk, or type it.' },
      { say: 'Good. In Unit 3 you use all this at work: a front desk, a phone line, labels and a keyboard. First, do your homework and write your name.' },
    ],
    recap: [
      'Write foreign names by sound: Дэн, Майк, Кейт, Эмма, Сара, Джон, Алекс.',
      'Use э after a hard consonant (Дэн), дж for j (Джон), ай for long i (Майк) and ей or эй for ay (Кейт).',
      'English h becomes г or х (Гарри); th becomes т or с (Томас).',
      'Introduce yourself with Меня зовут …, then spell it if you are asked: Как пишется?',
    ],
    words: [
      { term: 'Дэн', means: 'Dan', say: 'dehn' },
      { term: 'Сэм', means: 'Sam', say: 'sehm' },
      { term: 'Эмма', means: 'Emma', say: 'EH-mah' },
      { term: 'Майк', means: 'Mike', say: 'mike' },
      { term: 'Кейт', means: 'Kate', say: 'kayt' },
      { term: 'Джон', means: 'John', say: 'dzhohn' },
      { term: 'Алекс', means: 'Alex', say: 'ah-LYEKS' },
      { term: 'Анна', means: 'Anna', say: 'AH-nah' },
      { term: 'Сара', means: 'Sara', say: 'SAH-rah' },
      { term: 'Гарри', means: 'Harry', say: 'GAH-ree' },
      { term: 'как пишется?', means: 'how is it written?', say: 'kahk PEE-shih-tsah' },
    ],
    homework: {
      deed: 'Write six names in Cyrillic, check one against Russian Wikipedia',
      how: '1. Write your first name and last name in Cyrillic, by sound. 2. Write four more names: family, friends or famous people. 3. Search Russian Wikipedia for a famous person with your first name and compare the spelling. Fix yours if needed. 4. Make a name card with each name and how it is said. 5. Record yourself saying «Меня зовут …» with your Cyrillic name.',
      link: 'https://ru.wikipedia.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'russ101-9',
    title: 'At a hotel front desk: greeting a guest, names and forms',
    minutes: 13,
    goals: [
      'Greet a Russian-speaking guest formally and ask for a passport politely',
      'Find the surname, first name and patronymic on a Russian form',
      'Copy a guest’s name exactly from the passport, and tell a coworker what you did',
    ],
    steps: [
      {
        say: 'Здравствуйте! Welcome to Unit 3, On the Job. Each lesson is one real work case. Today you are new at a hotel front desk, and a guest arrives.',
        board: {
          title: 'RUSS 101 · Lesson 9: The hotel front desk',
          lines: [
            'The case: a Russian-speaking guest checks in',
            'Greet · passport · name · key · goodbye',
            'The tools: booking, registration card, passport',
            'The result: a note for the next shift',
          ],
        },
      },
      { say: 'You are not a fluent speaker. Nobody expects it. A hotel wants a polite greeting, the right name on the card and no mistakes with a passport.' },
      {
        say: 'First the greeting. A guest is a stranger, so always the polite вы. Here are your five lines for a check-in, in the order you say them.',
        board: {
          title: 'Check-in in five lines',
          lines: [
            'Здравствуйте! Добро пожаловать!',
            'Паспорт, пожалуйста.',
            'Ваша фамилия?',
            'Вот ваш ключ.',
            'Хорошего дня!',
          ],
        },
      },
      { phrase: { text: 'Добро пожаловать!', say: 'dah-BROH pah-ZHAH-lah-vaht', means: 'Welcome!' } },
      { phrase: { text: 'Паспорт, пожалуйста.', say: 'PAHS-pahrt, pah-ZHAH-loo-stah', means: 'Passport, please.' } },
      { say: 'Паспорт is stressed on its first syllable, so the о after it says ah: PAHS-pahrt. Добро пожаловать is the standard welcome. Say it with a smile.' },
      { speak: { text: 'Здравствуйте! Добро пожаловать!', say: 'ZDRAST-vooy-tyeh! dah-BROH pah-ZHAH-lah-vaht', means: 'Hello! Welcome!' } },
      {
        say: 'Now the form. A Russian form asks three things about a person, surname first. Learn these three words and you can read a registration card.',
        board: {
          title: 'Three parts of a name',
          lines: [
            'Фамилия = surname:   Петров',
            'Имя = first name:    Иван',
            'Отчество = patronymic (from the father):  Сергеевич',
            'The order on a Russian form: Фамилия, Имя, Отчество',
          ],
        },
      },
      { phrase: { text: 'Ваша фамилия?', say: 'VAH-shah fah-MEE-lee-yah', means: 'Your last name?' } },
      {
        check: {
          ask: 'A card says: Фамилия: Иванова. Имя: Мария. Which is her last name?',
          replies: ['Мария', 'Иванова', 'Both of them'],
          right: 1,
          why: 'Фамилия is the surname. Her first name, имя, is Мария. Names are often read surname first on a Russian form.',
        },
      },
      { say: 'A hotel runs on small checks. Before a guest leaves the desk, read the card back once: name, room and dates. One look saves a long fix later.' },
      {
        say: 'Here is the standard that matters. A booking must match the passport. English spellings of Russian names vary, so you copy the passport, not your ear.',
        board: {
          title: 'Spelling a guest’s name',
          lines: [
            'Cyrillic names have several English spellings',
            'Дмитрий: Dmitry, Dmitri, Dmitrii …',
            'Copy the Latin line of the passport exactly',
            'Cannot read it? Ask: «Напишите, пожалуйста.»',
          ],
        },
      },
      { say: 'Напишите means “please write it.” Handing a pen to the guest is always correct. It is better than a guess, and nobody is offended.' },
      { phrase: { text: 'Напишите, пожалуйста.', say: 'nah-pee-SHIH-tyeh, pah-ZHAH-loo-stah', means: 'Please write it down.' } },
      {
        check: {
          ask: 'The booking says DMITRY SMIRNOV. The passport’s Latin line says DMITRII SMIRNOV. Which do you copy?',
          replies: ['DMITRY, to match the booking', 'DMITRII, exactly as the passport', 'Whichever looks more English'],
          right: 1,
          why: 'The passport is the official document. Copy it exactly. If the booking differs, note it and tell a supervisor rather than guess.',
        },
      },
      {
        say: 'Ethics. A passport is private. Use it for the registration and nothing else. Do not photograph it without permission, and hand it back at once.',
      },
      { speak: { text: 'Паспорт, пожалуйста. Ваша фамилия?', say: 'PAHS-pahrt, pah-ZHAH-loo-stah. VAH-shah fah-MEE-lee-yah', means: 'Passport, please. Your last name?' } },
      { say: 'On a real desk you meet the booking, a registration card, the passport and a key card. Each has a name on it, so check them against each other.' },
      { phrase: { text: 'Вот ваш ключ.', say: 'voht vahsh klyooch', means: 'Here is your key.' } },
      { speak: { text: 'Вот ваш ключ. Хорошего дня!', say: 'voht vahsh klyooch. khah-ROH-shih-vah dnyah', means: 'Here is your key. Have a good day!' } },
      {
        lab: {
          title: 'A check-in at the demonstration desk',
          at: 0,
          intro: 'Come to the demonstration table. It is set up as a front desk, with a registration card and a passport. You are on shift.',
          steps: [
            {
              do: 'Greet the guest',
              ask: 'A guest walks in. What do you say?',
              replies: ['Привет!', 'Здравствуйте! Добро пожаловать!', 'Пока!'],
              right: 1,
              why: 'A guest is a stranger, so the polite hello and the welcome. Привет is for friends, and пока means bye.',
            },
            { do: 'Ask for the passport', see: 'You say «Паспорт, пожалуйста.» The guest answers «Вот, пожалуйста» and hands it over. You say «Спасибо.»' },
            {
              do: 'Read the card line «Имя: Иван»',
              ask: 'What is Иван?',
              replies: ['His surname', 'His first name', 'His patronymic'],
              right: 1,
              why: 'Имя is the first name: Иван. The surname is on the line marked Фамилия, and the patronymic on Отчество.',
            },
            {
              do: 'Copy the name into the booking',
              ask: 'The passport’s Latin line reads PETROV. What do you type?',
              replies: ['PETROV, exactly as printed', 'PYETROV, to match the sound', 'PETROFF, the usual English way'],
              right: 0,
              why: 'Copy the passport exactly: PETROV. The booking must match the document, whatever the sound or the usual spelling.',
            },
            { do: 'Hand over the key', see: 'You say «Вот ваш ключ. Хорошего дня!» The guest smiles: «Спасибо!» The check-in took thirty seconds, and you used six Russian phrases.' },
          ],
          record: 'Write the five lines of a check-in in Cyrillic with the stress marked.',
          after: 'That is a real check-in. Polite, correct and quick: a good hotel could hire that.',
        },
      },
      {
        say: 'Last, tell the next shift what happened. A handoff note is short and plain: who, what, what is left. Here is a model.',
        board: {
          title: 'A handoff note',
          lines: [
            'Guest: Petrov, Ivan, Room 214, checked in at 3 PM.',
            'Spelling copied from the passport (PETROV, IVAN).',
            'Guest speaks Russian; I used basic phrases.',
            'Open: guest asked about breakfast, needs a bilingual coworker.',
          ],
        },
      },
      { translate: { ask: 'Write in Russian: Welcome!', accept: ['Добро пожаловать!', 'dobro pozhalovat', 'dobro pozhalovat’', 'dobro pojalovat'], hint: 'Two words. The first starts with Д and has a stressed о at the end.' } },
      { translate: { ask: 'Write in Russian: Passport, please.', accept: ['Паспорт, пожалуйста.', 'pasport pozhaluysta', 'pasport pozhaluista', 'pasport pozhalujsta', 'Ваш паспорт, пожалуйста.', 'vash pasport pozhaluysta'], hint: 'Паспорт is a borrowed word. The second word you know from the kiosk.' } },
      {
        listen: {
          text: 'Ваша фамилия?',
          ask: 'What did the guest ask you?',
          replies: ['Your first name?', 'Your last name?', 'Your room number?'],
          right: 1,
          why: 'Ваша фамилия? is “Your last name?” The word фамилия is a false cousin: it means a surname, never a family.',
        },
      },
      {
        explain: {
          ask: 'Explain how to handle a guest’s name correctly, and what you do when you cannot read it.',
          look: ['passport', 'copy', 'Latin', 'write', 'ask'],
          model: 'Copy the name exactly from the passport’s Latin line, so the booking matches the document. If you cannot read it, ask the guest to write it, and tell a supervisor if something does not match.',
        },
      },
      { pause: 'Вопросы? Any questions about the front desk or the forms? Ask me — hold V to talk, or type it.' },
      { say: 'You have a working script: five lines, a rule for names and a note. Next time: the phone, and what to do when the guest speaks faster than you.' },
    ],
    recap: [
      'A check-in in Russian: Здравствуйте! Добро пожаловать! Паспорт, пожалуйста. Ваша фамилия? Вот ваш ключ. Хорошего дня!',
      'A Russian form lists Фамилия (surname), Имя (first name), Отчество (patronymic from the father), surname first.',
      'Copy a name exactly from the passport’s Latin line, and ask Напишите, пожалуйста if unsure.',
      'A passport is private: use it for the registration only, and tell the next shift in a short note.',
    ],
    words: [
      { term: 'добро пожаловать', means: 'welcome', say: 'dah-BROH pah-ZHAH-lah-vaht' },
      { term: 'паспорт', means: 'passport', say: 'PAHS-pahrt' },
      { term: 'имя', means: 'first name', say: 'EE-myah' },
      { term: 'фамилия', means: 'last name', say: 'fah-MEE-lee-yah' },
      { term: 'отчество', means: 'patronymic (from the father)', say: 'OHT-chee-stvah' },
      { term: 'номер', means: 'room; number', say: 'NOH-myer' },
      { term: 'ключ', means: 'key', say: 'klyooch' },
      { term: 'гость', means: 'guest', say: 'gohst' },
      { term: 'вот ваш ключ', means: 'here is your key', say: 'voht vahsh klyooch' },
      { term: 'напишите', means: 'please write (it down)', say: 'nah-pee-SHIH-tyeh' },
      { term: 'хорошего дня', means: 'have a good day', say: 'khah-ROH-shih-vah dnyah' },
    ],
    homework: {
      deed: 'Make a check-in card and a mock handoff note',
      how: '1. Write the five check-in lines in Cyrillic on a card, with the stress marked and how each is said. 2. Say the whole check-in aloud three times and record it on your phone. 3. Write three example names in Cyrillic with a Latin spelling next to each. 4. Write a four-line handoff note to the next shift, in English, like the model on the board. 5. Keep the card and the note together.',
      link: 'https://en.wikipedia.org/wiki/Romanization_of_Russian',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'russ101-10',
    title: 'On the phone and at the counter: a polite script',
    minutes: 12,
    goals: [
      'Open a call or a counter visit in formal Russian and offer help',
      'Say honestly that you speak a little Russian, and ask someone to repeat or slow down',
      'Take a name and a request and hand them to a colleague in writing',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you work a service counter or a phone line. A Russian speaker needs help, and you speak a little. The job is to be kind and clear.',
        board: {
          title: 'RUSS 101 · Lesson 10: The phone and the counter',
          lines: [
            'The case: a customer who speaks Russian',
            'Open · listen · ask to repeat · hand over',
            'Always вы, always polite',
            'The result: a note to a bilingual colleague',
          ],
        },
      },
      { say: 'The first rule of service in any language is honesty. Do not pretend to be fluent. Say what you can do, then get the right person.' },
      {
        say: 'Here is your opening. You say hello, give your name and offer help. These are set phrases: learn each as one piece.',
        board: {
          title: 'Opening a call',
          lines: [
            'Здравствуйте!',
            'Меня зовут Дэн.',
            'Чем могу помочь?  = how can I help?',
            'Я немного говорю по-русски.',
          ],
        },
      },
      { phrase: { text: 'Чем могу помочь?', say: 'chyem mah-GOO pah-MOHCH', means: 'How can I help?' } },
      { phrase: { text: 'Я немного говорю по-русски.', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROO-skee', means: 'I speak a little Russian.' } },
      { say: 'Say the second line early. It sets the customer’s expectations, and Russians are usually patient with a beginner who is trying.' },
      { speak: { text: 'Чем могу помочь?', say: 'chyem mah-GOO pah-MOHCH', means: 'How can I help?' } },
      { say: 'Say these lines slowly and warmly. A hurried “repeat” sounds rude in any language. A slow Повторите, пожалуйста sounds like a professional.' },
      {
        say: 'You will not understand everything. These three lines keep you in control: not understood, say it again, and speak slowly.',
        board: {
          title: 'When you do not follow',
          lines: [
            'Я не понимаю.  = I do not understand.',
            'Повторите, пожалуйста.  = please repeat.',
            'Говорите медленнее, пожалуйста.  = more slowly, please.',
            'Минутку, пожалуйста.  = one moment, please.',
          ],
        },
      },
      { phrase: { text: 'Повторите, пожалуйста.', say: 'pahf-tah-REE-tyeh, pah-ZHAH-loo-stah', means: 'Please repeat.' } },
      { say: 'Hear it: the в in повторите says f before т, the rule from Lesson 7. And медленнее is the stressed word of the phrase: MYED-lee-nyeh-yeh.' },
      { speak: { text: 'Я не понимаю. Повторите, пожалуйста.', say: 'yah nee pah-nee-MAH-yoo. pahf-tah-REE-tyeh, pah-ZHAH-loo-stah', means: 'I do not understand. Please repeat.' } },
      {
        check: {
          ask: 'The customer talks fast and you caught nothing. Which line do you use first?',
          replies: ['Пока!', 'Повторите, пожалуйста.', 'Меня зовут Дэн.'],
          right: 1,
          why: 'Повторите, пожалуйста asks politely for a repeat. Пока is a casual goodbye, and a name does not answer a question you missed.',
        },
      },
      {
        say: 'When you cannot solve the problem, the standard step is a handoff. Take the name and the request, say one moment, and bring a colleague who is fluent.',
      },
      {
        say: 'Write down what you got. A good note has four parts. It is the same record a help desk keeps in its ticket system.',
        board: {
          title: 'A short service note',
          lines: [
            'Who: Mrs. Ivanova (spelled for me: ИВАНОВА)',
            'What she asked: about a refund, said “возврат”',
            'What I said: I speak a little; I asked her to wait',
            'Next: Anna (Russian speaker) to call her back',
          ],
        },
      },
      { say: 'The last courtesy is the goodbye. At the end of a call you say thanks for the call and all the best. Notice the formal warmth.' },
      { speak: { text: 'Минутку, пожалуйста.', say: 'mee-NOOT-koo, pah-ZHAH-loo-stah', means: 'One moment, please.' } },
      { say: 'Keep the note in the same place every time, on paper or in a ticket. A good record means the next person never has to ask the customer again.' },
      { phrase: { text: 'Спасибо за звонок. Всего доброго!', say: 'spah-SEE-bah zah zvah-NOHK. fsee-VOH DOHB-rah-vah', means: 'Thanks for calling. All the best!' } },
      {
        check: {
          ask: 'A customer asks for something you cannot do. What is the right move?',
          replies: ['Guess and hope', 'Say one moment and get a bilingual colleague', 'Hang up'],
          right: 1,
          why: 'Honest and helpful: Минутку, пожалуйста, and bring someone fluent. Guessing can give wrong information, which is worse than a short wait.',
        },
      },
      {
        lab: {
          title: 'Serving Aunt Zina',
          at: 2,
          intro: 'Come to the kiosk. This time Aunt Zina is the customer and you are behind the window. Serve her in Russian.',
          steps: [
            {
              do: 'Open the visit',
              ask: 'Aunt Zina arrives. What is your opening?',
              replies: ['Здравствуйте! Чем могу помочь?', 'Пока! Чем могу помочь?', 'Спасибо! Вот ваш ключ.'],
              right: 0,
              why: 'Hello, then how can I help. The others mix a goodbye or a handing-over phrase into the start.',
            },
            { do: 'She speaks quickly', see: 'Aunt Zina says a long sentence. You catch only “хлеб.” You do not panic. You say «Повторите, пожалуйста.»' },
            {
              do: 'Tell her you are a beginner',
              ask: 'Which sentence says “I speak a little Russian”?',
              replies: ['Я немного говорю по-русски.', 'Я не понимаю.', 'Говорите медленнее.'],
              right: 0,
              why: 'Я немного говорю по-русски means “I speak a little Russian.” The others say “I don’t understand” and “speak more slowly.”',
            },
            { do: 'Say goodbye', see: 'You say «Спасибо за звонок» by habit and she laughs: «Это не звонок, это киоск!» (This is not a call, this is a kiosk!) Right: звонок is a call. At a counter say «Всего доброго!» alone.' },
          ],
          record: 'Write your own service opening and your three “I do not follow” lines.',
          after: 'Honest, polite and organized. You can serve a customer without a perfect accent.',
        },
      },
      { translate: { ask: 'Write in Russian: How can I help?', accept: ['Чем могу помочь?', 'chem mogu pomoch', 'chem mogu pomoch’', 'chem mahgu pamoch'], hint: 'Three words. The first one means “with what.”' } },
      { translate: { ask: 'Write in Russian: Please repeat.', accept: ['Повторите, пожалуйста.', 'Повторите пожалуйста', 'povtorite pozhaluysta', 'povtorite pozhaluista', 'povtorite pozhalujsta'], hint: 'The first word starts with по and has the sound ф in the middle.' } },
      {
        listen: {
          text: 'Минутку, пожалуйста.',
          ask: 'What did she say?',
          replies: ['One moment, please.', 'Thank you for calling.', 'I do not understand.'],
          right: 0,
          why: 'Минутку, пожалуйста is “one moment, please.” You can say it yourself when you go to get a colleague.',
        },
      },
      {
        note: {
          prompt: 'Write a short note you could hand to a colleague after a customer call. Use the four parts: who, what, what you said, next.',
          example: 'Who: Mr. Petrov. What: asked about a delivery. What I said: I speak a little, asked him to wait. Next: Anna calls him back.',
        },
      },
      { pause: 'Вопросы? Any questions about the phone, the counter or the note? Ask me — hold V to talk, or type it.' },
      { say: 'Good. Your honesty is a skill employers prize. Next time we read the labels on a delivery, and the safety questions that come with them.' },
    ],
    recap: [
      'Open formally: Здравствуйте! Меня зовут … Чем могу помочь? Say early: Я немного говорю по-русски.',
      'When you do not follow: Я не понимаю. Повторите, пожалуйста. Говорите медленнее, пожалуйста.',
      'Say Минутку, пожалуйста and bring a fluent colleague when you cannot solve it; never guess.',
      'Close with Всего доброго! and a four-part note: who, what, what you said, next.',
    ],
    words: [
      { term: 'чем могу помочь?', means: 'how can I help?', say: 'chyem mah-GOO pah-MOHCH' },
      { term: 'я немного говорю по-русски', means: 'I speak a little Russian', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROO-skee' },
      { term: 'я не понимаю', means: 'I do not understand', say: 'yah nee pah-nee-MAH-yoo' },
      { term: 'повторите', means: 'please repeat', say: 'pahf-tah-REE-tyeh' },
      { term: 'медленнее', means: 'more slowly', say: 'MYED-lee-nyeh-yeh' },
      { term: 'минутку', means: 'one moment', say: 'mee-NOOT-koo' },
      { term: 'всего доброго', means: 'all the best', say: 'fsee-VOH DOHB-rah-vah' },
      { term: 'звонок', means: 'a call; a bell', say: 'zvah-NOHK' },
      { term: 'спасибо за звонок', means: 'thanks for calling', say: 'spah-SEE-bah zah zvah-NOHK' },
      { term: 'возврат', means: 'a refund; a return', say: 'vahz-VRAHT' },
    ],
    homework: {
      deed: 'Write and record a one-minute service script',
      how: '1. Write a script of eight lines in Russian: your opening, the “I speak a little” line, the three “I do not follow” lines, one moment, thanks and goodbye. 2. Add the stress and how each is said. 3. Record yourself reading it twice on your phone. 4. Write a four-part service note for an imaginary customer. 5. Keep the script, the recording and the note together.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'russ101-11',
    title: 'Package labels at work: ingredients, dates and safety',
    minutes: 13,
    goals: [
      'Read the key words on a Russian food or shipping label',
      'Read a date and a decimal on a Russian label without mixing them up',
      'Know when a label is too important to read alone, and report it clearly',
    ],
    steps: [
      {
        say: 'Здравствуйте! Today you work in a store’s back room. A pallet of Russian groceries arrives, and your manager asks what is on the labels.',
        board: {
          title: 'RUSS 101 · Lesson 11: Package labels',
          lines: [
            'The case: a delivery with Russian labels',
            'Ingredients, weight, dates, handling',
            'Dates are day first: 05.11.2027',
            'The result: an email to your manager',
          ],
        },
      },
      { say: 'You can already read the letters, so you can read a label. What you need now are the small words that labels use again and again.' },
      {
        say: 'First, the ingredients. A label has a line starting with состав, which means composition, or ingredients. Notice that the в at the end says f.',
        board: {
          title: 'The ingredient line',
          lines: [
            'Состав = sah-STAHF = ingredients',
            'мука = flour · сахар = sugar · соль = salt',
            'яйца = eggs · молоко = milk · масло = butter, oil',
            'Содержит = it contains',
          ],
        },
      },
      { phrase: { text: 'состав, мука, сахар', say: 'sah-STAHF, moo-KAH, SAH-khar', means: 'ingredients, flour, sugar' } },
      { phrase: { text: 'яйца, молоко, масло', say: 'YAY-tsah, mah-lah-KOH, MAHS-lah', means: 'eggs, milk, butter' } },
      { speak: { text: 'состав: мука, сахар, соль', say: 'sah-STAHF: moo-KAH, SAH-khar, sohl', means: 'ingredients: flour, sugar, salt' } },
      { say: 'Weights are short: г is grams, кг kilograms, мл milliliters. The numbers are the digits you know, so these are quick to read.' },
      {
        say: 'Now the dates. This is the trap that costs money. Russia writes the day first, then the month, then the year, with dots between them.',
        board: {
          title: 'Dates and numbers',
          lines: [
            'Срок годности = shelf life (a date or a span)',
            'Годен до 05.11.2027 = good until 5 Nov 2027',
            'Not May 11! Day, month, year.',
            'Decimals use a comma: 3,2% = three point two',
          ],
        },
      },
      { speak: { text: 'срок годности', say: 'srohk GOHD-nah-stee', means: 'shelf life, best before' } },
      { phrase: { text: 'срок годности', say: 'srohk GOHD-nah-stee', means: 'shelf life, best before' } },
      { say: 'The comma is a decimal point. Milk with 3,2% fat is three point two. The English reader sees a thousand or a list. Do not make that mistake.' },
      {
        check: {
          ask: 'A label says: годен до 03.12.2027. Which date is that?',
          replies: ['March 12, 2027', 'December 3, 2027', 'March 12, 2037'],
          right: 1,
          why: 'Day first: 3 December 2027. In the U.S. 03.12 would be March 12, which is the trap. Russian labels put the day first.',
        },
      },
      {
        say: 'Next, handling words on boxes. Хрупкое is fragile, and верх means up, with an arrow. Осторожно you know. These protect the goods.',
        board: {
          title: 'Words on boxes',
          lines: [
            'ХРУПКОЕ = KHROOP-kah-yeh = fragile',
            'ВЕРХ = vyerkh = top, this side up',
            'ОСТОРОЖНО = careful',
            'вес = vyes = weight;  500 г = 500 grams',
          ],
        },
      },
      { phrase: { text: 'хрупкое, верх', say: 'KHROOP-kah-yeh, vyerkh', means: 'fragile, top' } },
      {
        say: 'Now the safety rule, and it matters most. A label with allergens must never be read from a beginner’s guess. People have serious allergies.',
      },
      {
        say: 'Look for содержит, “contains,” and then a word such as молоко or орехи, nuts. If you see it, do not decide alone. Ask a fluent reader.',
      },
      { speak: { text: 'содержит молоко', say: 'sah-deer-ZHIHT mah-lah-KOH', means: 'contains milk' } },
      {
        check: {
          ask: 'You read содержит орехи on a package, but you are not sure what орехи means. What do you do?',
          replies: ['Shelve it as it is', 'Check with a fluent reader before it goes on sale', 'Cross it out with a marker'],
          right: 1,
          why: 'An allergen line affects people’s safety. A beginner never decides alone: ask a fluent reader or the supplier’s official sheet first.',
        },
      },
      {
        lab: {
          title: 'The kiosk’s jars and labels',
          at: 2,
          intro: 'Come to the kiosk. Aunt Zina has jars and packages with labels for you to check, as you would a delivery.',
          steps: [
            {
              do: 'Read the line «Состав: мука, сахар, яйца»',
              ask: 'What kind of product is this?',
              replies: ['Something baked', 'Fruit juice', 'A pickle'],
              right: 0,
              why: 'Flour, sugar and eggs are the ingredients of a baked good. Aunt Zina smiles: “мука is flour, мука with a different stress is torment.”',
            },
            {
              do: 'Read the date «до 05.11.2027»',
              ask: 'When does it expire?',
              replies: ['May 11, 2027', 'November 5, 2027', 'January 5, 2011'],
              right: 1,
              why: 'Day first: 5 November 2027. A manager who reads it as May 11 could pull good stock or sell bad.',
            },
            {
              do: 'Read the milk label «молоко 3,2%»',
              ask: 'What does 3,2% mean?',
              replies: ['Three thousand two hundred', 'Three point two percent', 'Three or two percent'],
              right: 1,
              why: 'The comma is a decimal point: 3.2%. Russian prints decimals with a comma and puts the date day first.',
            },
            { do: 'Read the box «ХРУПКОЕ. ВЕРХ»', see: 'Khroop-kah-yeh, vyerkh: fragile, this side up. You stack it with the arrow pointing up. Aunt Zina nods: «Правильно!»' },
          ],
          record: 'Write the label words you can now read and what each one means.',
          after: 'You read ingredients, a date and a box. And, just as important, you know where your reading stops.',
        },
      },
      {
        say: 'Last, tell your manager. A good message says what you read, what you are sure of and what you are not. This is the model.',
        board: {
          title: 'An email to your manager',
          lines: [
            'Subject: Russian labels, pallet 4',
            'I read: flour, sugar, eggs; best before 05.11.2027.',
            'Note: date is day.month.year, 5 November.',
            'Not sure: one label says «содержит орехи» — please check.',
          ],
        },
      },
      { say: 'Check your own reading by reading it aloud or recording it. A word you stumble on goes on a list to look up before the next delivery.' },
      { translate: { ask: 'Write in Russian: ingredients (the label heading).', accept: ['Состав', 'sostav'], hint: 'Starts with с and ends with the letter в.' } },
      { translate: { ask: 'Write in Russian: flour.', accept: ['мука', 'muka'], hint: 'Four letters: м, у, к, а.' } },
      {
        listen: {
          text: 'срок годности',
          ask: 'What did you hear?',
          replies: ['Shelf life', 'Ingredients', 'Weight'],
          right: 0,
          why: 'srohk GOHD-nah-stee is shelf life, best before. Ingredients is состав, and weight is вес.',
        },
      },
      {
        explain: {
          ask: 'Explain how you read a Russian date, and what you do about a label you are not sure of.',
          look: ['day', 'month', 'year', 'allergen', 'ask'],
          model: 'A Russian date goes day, month, year, so 05.11 is 5 November. If a label is about safety, like allergens, I do not guess: I ask a fluent reader and say clearly what I am unsure of.',
        },
      },
      { pause: 'Вопросы? Any questions about labels, dates or the safety rule? Ask me — hold V to talk, or type it.' },
      { say: 'Good work. The most professional sentence in this lesson is “I am not sure, please check.” Next time we use a keyboard and a translation tool.' },
    ],
    recap: [
      'Label words: состав (ingredients), мука, сахар, соль, яйца, молоко, масло, содержит (contains), вес (weight).',
      'Dates go day.month.year, so 05.11.2027 is 5 November; a decimal uses a comma, so 3,2% is 3.2 percent.',
      'Box words: ХРУПКОЕ (fragile), ВЕРХ (top), ОСТОРОЖНО (careful).',
      'For allergens and safety, never guess: ask a fluent reader or check official information, and report what you are unsure of.',
    ],
    words: [
      { term: 'состав', means: 'ingredients, composition', say: 'sah-STAHF' },
      { term: 'мука', means: 'flour', say: 'moo-KAH' },
      { term: 'сахар', means: 'sugar', say: 'SAH-khar' },
      { term: 'соль', means: 'salt', say: 'sohl' },
      { term: 'яйца', means: 'eggs', say: 'YAY-tsah' },
      { term: 'масло', means: 'butter; oil', say: 'MAHS-lah' },
      { term: 'орехи', means: 'nuts', say: 'ah-RYEH-khee' },
      { term: 'содержит', means: 'contains', say: 'sah-deer-ZHIHT' },
      { term: 'срок годности', means: 'shelf life, best before', say: 'srohk GOHD-nah-stee' },
      { term: 'вес', means: 'weight', say: 'vyes' },
      { term: 'хрупкое', means: 'fragile', say: 'KHROOP-kah-yeh' },
      { term: 'верх', means: 'top, up', say: 'vyerkh' },
    ],
    homework: {
      deed: 'Decode five Russian label lines and write a short report',
      how: '1. Find pictures of Russian food packaging online, from a Russian grocery store site or an online grocer. 2. Choose five label lines with ingredients, a date or a weight. 3. For each, write the Cyrillic and what you can read. 4. Mark anything you are not sure of, especially allergens. 5. Write a five-line email to an imaginary manager like the model: what you read, and what needs a fluent check.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'russ101-12',
    title: 'Typing Russian and checking a machine translation',
    minutes: 13,
    goals: [
      'Set up a Russian keyboard on your phone and your computer',
      'Write a short, formal Russian email using phrases you know',
      'Check a machine translation by translating it back, and know when to call a professional',
    ],
    steps: [
      {
        say: 'Здравствуйте! In a modern job you type Russian more often than you speak it. Today a coworker asks you to write a short email to a Russian vendor.',
        board: {
          title: 'RUSS 101 · Lesson 12: Keyboards and machine translation',
          lines: [
            'The case: a short email to a Russian vendor',
            'Set up a Russian keyboard',
            'Write it, then check any translation',
            'Know when you need a professional',
          ],
        },
      },
      { say: 'Start with the keyboard. On a phone, you add Russian in the keyboard settings, and the letters appear in a familiar layout. It takes a minute.' },
      {
        say: 'On a computer, add Russian as an input language in your settings. The standard layout is called ЙЦУКЕН, after the first six letters on its top row.',
        board: {
          title: 'Getting a Russian keyboard',
          lines: [
            'Phone: Settings → Keyboard → add Russian',
            'Computer: add Russian as an input language',
            'Standard layout: ЙЦУКЕН (first six letters, top row)',
            'A phonetic layout puts б where b is: easier to start',
          ],
        },
      },
      { say: 'A phonetic layout matches each Russian letter to the English key that sounds alike. It is slower than the standard one, but easier at first.' },
      { phrase: { text: 'клавиатура', say: 'klah-vee-ah-TOO-rah', means: 'a keyboard' } },
      { phrase: { text: 'письмо, слово', say: 'pees-MOH, SLOH-vah', means: 'a letter, a word' } },
      { phrase: { text: 'переводчик, перевод', say: 'pee-ree-VOHT-cheek, pee-ree-VOHT', means: 'a translator, a translation' } },
      { speak: { text: 'клавиатура, письмо', say: 'klah-vee-ah-TOO-rah, pees-MOH', means: 'a keyboard, a letter' } },
      {
        say: 'Now the email. You know enough for a short formal one. Here is a model built from words from this class and from the front desk.',
        board: {
          title: 'A short formal email',
          lines: [
            'Здравствуйте!',
            'Меня зовут Дэн. Спасибо за помощь.',
            'Простите за ошибки.',
            'С уважением, Дэн',
          ],
        },
      },
      { phrase: { text: 'Простите за ошибки.', say: 'prah-STEE-tyeh zah ah-SHIHP-kee', means: 'Sorry for the mistakes.' } },
      { say: 'Hear it: ошибки has б, but before к it goes quiet: ah-SHIHP-kee. The same sound rule again. And «С уважением» is a standard sign-off, “with respect.”' },
      { speak: { text: 'С уважением, Дэн', say: 's oo-vah-ZHEH-nee-yem, dehn', means: 'Sincerely, Dan' } },
      {
        say: 'Often a translation tool will draft a longer message. That is fine as a start. But a machine translation is a tool, not a translator. Check it.',
        board: {
          title: 'Checking a machine translation',
          lines: [
            '1. Keep the English short and plain',
            '2. Translate it into Russian',
            '3. Translate the Russian back into English',
            '4. Does it still say what you meant?',
          ],
        },
      },
      {
        say: 'Look for the usual problems. Names and numbers can change. Formal and casual can mix: a tool may write «Привет» to a vendor, which is too casual.',
      },
      {
        check: {
          ask: 'A tool turned your English email into Russian beginning «Привет!». The email is for a new vendor. What do you do?',
          replies: ['Send it, it is fine', 'Change it to Здравствуйте!', 'Delete the greeting'],
          right: 1,
          why: 'Привет is casual, for friends. A new vendor gets the polite Здравствуйте!. Always check the tone, because a tool often picks casual.',
        },
      },
      {
        say: 'Now the limits, part of the professional standard. Do not paste private customer data into a free online tool. Follow your employer’s rules.',
      },
      { say: 'For a contract, a medical form or a legal notice, a machine translation is not enough. Ask for a professional translator: переводчик.' },
      {
        check: {
          ask: 'Your manager wants a signed contract translated into Russian for a client. Which is best?',
          replies: ['A free translation app and a quick check', 'A professional translator', 'You, after one class'],
          right: 1,
          why: 'A contract carries legal weight, so it needs a professional translator who is responsible for the result. A tool or a beginner is not enough.',
        },
      },
      {
        lab: {
          title: 'The laptop at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A laptop is open on a half-written email to a Russian vendor. Help finish it.',
          steps: [
            {
              do: 'Check the greeting the tool wrote',
              ask: 'It begins «Привет, как дела?». What should it say?',
              replies: ['Здравствуйте!', 'Пока!', 'Спасибо!'],
              right: 0,
              why: 'A vendor you do not know gets the polite Здравствуйте!. Привет, как дела is for friends.',
            },
            { do: 'Add your own sign-off', see: 'You type «С уважением, Дэн» with a Russian keyboard. The э takes a moment to find: it is near the right end of the middle row.' },
            {
              do: 'Translate it back to English',
              ask: 'The back-translation says “With respect, Dan.” What does that tell you?',
              replies: ['The sign-off is correct', 'The tool lost the name', 'The email has to be redone'],
              right: 0,
              why: 'The meaning and the name came back right. That is the point of the back-translation: you check meaning without being fluent.',
            },
            { do: 'Decide who checks the rest', see: 'The email asks about prices and a contract. You mark it: “Simple parts checked by me. Prices and contract wording: a Russian-speaking colleague to review.”' },
          ],
          record: 'Write the four steps for checking a machine translation in your own words.',
          after: 'You wrote, checked and passed on what was beyond you. That is how a careful employee uses these tools.',
        },
      },
      { speak: { text: 'Спасибо за помощь.', say: 'spah-SEE-bah zah POH-mahshch', means: 'Thanks for the help.' } },
      { say: 'Before you press send, read your message once aloud in Russian. Your ear catches a missing letter or a wrong greeting that your eye skipped.' },
      { translate: { ask: 'Write in Russian: Sorry for the mistakes.', accept: ['Простите за ошибки.', 'prostite za oshibki'], hint: 'Three words. The first has the ending -ите, like повторите.' } },
      { translate: { ask: 'Write in Russian: Sincerely (the sign-off, “with respect”).', accept: ['С уважением', 's uvazheniem', 's uvazheniyem'], hint: 'Two words. The first is just the letter С.' } },
      {
        listen: {
          text: 'Спасибо за помощь.',
          ask: 'What did she say?',
          replies: ['Thanks for the help.', 'Sorry for the mistakes.', 'Welcome.'],
          right: 0,
          why: 'Спасибо за помощь is “thanks for the help.” It is a good line to close a work email.',
        },
      },
      {
        note: {
          prompt: 'Write three rules for using a translation tool at work: what you check, what you never paste, and when you call a professional.',
          example: 'I translate back to check meaning and tone. I never paste private data. Contracts and medical forms go to a professional.',
        },
      },
      { pause: 'Вопросы? Any questions about keyboards, emails or translation tools? Ask me — hold V to talk, or type it.' },
      { say: 'You are ready for your project. In Unit 4 you build one useful thing for your own life. Plan carefully; it starts with the next lesson.' },
    ],
    recap: [
      'Add a Russian keyboard on your phone and computer: the standard layout is ЙЦУКЕН, and a phonetic layout is easier to start with.',
      'A short formal email: Здравствуйте! … Спасибо за помощь. Простите за ошибки. С уважением, …',
      'Check a machine translation by translating it back, and watch names, numbers and tone (Привет or Здравствуйте).',
      'Do not paste private data into a free tool, and use a professional (переводчик) for contracts, medical and legal papers.',
    ],
    words: [
      { term: 'клавиатура', means: 'keyboard', say: 'klah-vee-ah-TOO-rah' },
      { term: 'письмо', means: 'letter, message', say: 'pees-MOH' },
      { term: 'слово', means: 'word', say: 'SLOH-vah' },
      { term: 'перевод', means: 'translation', say: 'pee-ree-VOHT' },
      { term: 'переводчик', means: 'translator, interpreter', say: 'pee-ree-VOHT-cheek' },
      { term: 'ошибка', means: 'mistake', say: 'ah-SHIHP-kah' },
      { term: 'простите за ошибки', means: 'sorry for the mistakes', say: 'prah-STEE-tyeh zah ah-SHIHP-kee' },
      { term: 'спасибо за помощь', means: 'thanks for the help', say: 'spah-SEE-bah zah POH-mahshch' },
      { term: 'с уважением', means: 'sincerely, with respect', say: 's oo-vah-ZHEH-nee-yem' },
      { term: 'русский', means: 'Russian', say: 'ROO-skee' },
    ],
    homework: {
      deed: 'Set up a Russian keyboard and write a short email',
      how: '1. Add a Russian keyboard to your phone, and to your computer if you can. 2. Type your name, the date and the word письмо in Cyrillic. 3. Write a four-line formal email like the model, to an imaginary vendor. 4. Paste your English version into a translation tool, translate it into Russian, then translate that back, and note any differences. 5. Keep the email and a note of what the tool changed. Do not use real private data.',
      link: 'https://en.wikipedia.org/wiki/Russian_alphabet',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'russ101-13',
    title: 'Project, step 1: plan your Russian pocket guide',
    minutes: 12,
    goals: [
      'Say who your pocket guide is for and what it must let you do',
      'Choose twenty words and phrases you will really use',
      'Write a one-page plan with a test that shows when you are done',
    ],
    steps: [
      {
        say: 'Здравствуйте! Welcome to Unit 4, Your Project. For four lessons you build one thing and keep it. Today you plan it, and a good plan is half the work.',
        board: {
          title: 'RUSS 101 · Lesson 13: Plan your pocket guide',
          lines: [
            'The project: a Russian pocket guide you keep',
            'Step 1 plan · 2 build · 3 check · 4 show',
            'Choose your reason and your twenty items',
            'Write the test that says “done”',
          ],
        },
      },
      {
        say: 'The project is a double-sided card, paper or on your phone, and a one-minute recording. Everything on it is something you learned in this class.',
        board: {
          title: 'What the guide holds',
          lines: [
            'Side A: the letters that fool you, with a memory hook each',
            'Side B: twenty words and phrases, stress marked',
            'Your self-introduction in Cyrillic',
            'A recording of it, about one minute',
          ],
        },
      },
      { say: 'Start with a reason. A trip, a Russian-speaking friend, a job, or plain curiosity. The reason decides which words earn a place on the card.' },
      { phrase: { text: 'Я учу русский язык.', say: 'yah oo-CHOO ROO-skee yee-ZIHK', means: 'I am learning Russian.' } },
      { say: 'That sentence is new, and it belongs in your introduction. Учу means “I am learning,” русский is Russian, and язык you know: a language.' },
      {
        say: 'Now choose your twenty. My rule: pick a word only if you will say it, read it or hear it this month. A full card beats a long list.',
        board: {
          title: 'Twenty items, five groups',
          lines: [
            'Greetings: Здравствуйте, Привет, До свидания (3)',
            'Manners: Спасибо, Пожалуйста, Извините, да, нет (5)',
            'About you: Меня зовут …, Я учу русский язык (2)',
            'Things in your life: кофе, футбол, метро … (6)',
            'Signs you will meet: аптека, открыто, закрыто … (4)',
          ],
        },
      },
      { phrase: { text: 'Меня зовут Дэн.', say: 'mee-NYAH zah-VOOT dehn', means: 'My name is Dan.' } },
      { phrase: { text: 'Спасибо, пожалуйста, извините', say: 'spah-SEE-bah, pah-ZHAH-loo-stah, eez-vee-NEE-tyeh', means: 'thank you, please, sorry' } },
      { phrase: { text: 'Здравствуйте! Привет! До свидания!', say: 'ZDRAST-vooy-tyeh! pree-VYET! dah svee-DAH-nee-yah', means: 'Hello! Hi! Goodbye!' } },
      { speak: { text: 'Меня зовут Дэн. Я учу русский язык.', say: 'mee-NYAH zah-VOOT dehn. yah oo-CHOO ROO-skee yee-ZIHK', means: 'My name is Dan. I am learning Russian.' } },
      { speak: { text: 'Спасибо, пожалуйста, извините', say: 'spah-SEE-bah, pah-ZHAH-loo-stah, eez-vee-NEE-tyeh', means: 'thank you, please, sorry' } },
      {
        check: {
          ask: 'Your goal is a trip to Moscow this spring. Which word goes on your card first?',
          replies: ['метро', 'компьютер', 'университет'],
          right: 0,
          why: 'метро, the subway, is the word a traveler meets every day, on signs and maps. The other two are real words but not what a trip needs first.',
        },
      },
      { say: 'Pick the reason first, because it filters everything else. A guide for a trip needs signs and manners; one for a friend needs greetings and names.' },
      { say: 'Do not collect words you have never used. A dictionary holds hundreds of thousands. Your card holds twenty that you can really say.' },
      { say: 'Be honest about size. Twenty items and a minute of speech is a good project. A full course in a card is not. Small and finished beats big and dropped.' },
      {
        say: 'Next, a test that tells you when you are done. It must be something you can check yourself. “Get good at Russian” can never be finished.',
        board: {
          title: 'A test you can check',
          lines: [
            'Read all twenty cards in two minutes, stress right',
            'Spell and write your own name in Cyrillic',
            'Say your introduction in under a minute',
            'Make no more than two mistakes on a friend’s check',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal can you actually check when you are finished?',
          replies: ['Be good at Russian', 'Read twenty cards in two minutes with the stress right', 'Understand everything'],
          right: 1,
          why: 'A number, a time and a result. You can run that test and see if you passed. The others are wishes, not goals.',
        },
      },
      { speak: { text: 'Здравствуйте! Очень приятно.', say: 'ZDRAST-vooy-tyeh! OH-chyen pree-YAHT-nah', means: 'Hello! Nice to meet you.' } },
      { say: 'Write the plan so that a stranger could follow it. If a friend can read it and say what you will build, the plan is clear enough.' },
      {
        say: 'Last, the schedule. Four sittings of about thirty minutes, one for each step. Put all four on your real calendar now, with a date.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Today: the plan (this lesson’s homework)',
            'Sitting 2: build the card and take one recording',
            'Sitting 3: test, fix, record again',
            'Sitting 4: finish and show it to a real person',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing the twenty',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has a heap of word cards for a pocket guide. Help her sort the useful from the rest.',
          steps: [
            {
              do: 'Pick the first card for a visitor',
              ask: 'Dasha’s guide is for a visitor’s first day. Which card goes in first?',
              replies: ['Здравствуйте!', 'университет', 'компьютер'],
              right: 0,
              why: 'A greeting is used at once and every day. Words for places and things come after you can greet someone.',
            },
            { do: 'Sort the cards into five groups', see: 'Dasha lays out greetings, manners, about you, things and signs. She counts: three, five, two, six, four. Twenty. She claps. «Ровно двадцать!»' },
            {
              do: 'Check the card «хлеб»',
              ask: 'How would you mark its stress and sound?',
              replies: ['khlyep, one syllable', 'KHLEB, two syllables', 'khleb, with a b'],
              right: 0,
              why: 'хлеб has one vowel so one syllable, and the final б sounds like п: khlyep. Always write the sound next to the word.',
            },
            { do: 'Write the plan on the board', see: 'Dasha writes: reason, twenty items, the test, four dates. She underlines the test: “If you cannot check it, it is not a goal.”' },
          ],
          record: 'Write your reason for learning Russian, in one sentence, and your first five items.',
          after: 'A reason, twenty items, a test and four dates. That is a real project plan, and it fits on one page.',
        },
      },
      { translate: { ask: 'Write in Russian: I am learning Russian.', accept: ['Я учу русский язык.', 'ya uchu russkiy yazyk', 'ya uchu russkij yazyk', 'ya uchu russkii iazyk'], hint: 'Four words. The first is just the letter я.' } },
      { translate: { ask: 'Write in Russian: Nice to meet you.', accept: ['Очень приятно.', 'ochen priyatno', 'ochen priatno', 'ochen’ priyatno'], hint: 'Two words. The first starts with О and means “very.”' } },
      {
        listen: {
          text: 'Я учу русский язык.',
          ask: 'What did she say about herself?',
          replies: ['She teaches Russian', 'She is learning Russian', 'She is Russian'],
          right: 1,
          why: 'Я учу русский язык is “I am learning Russian.” It is the line your introduction will end on.',
        },
      },
      {
        note: {
          prompt: 'Write your one-page plan: your reason, your twenty items by group, your test and your four dates.',
          example: 'Reason: a spring trip. 20 items: 3 greetings, 5 manners … Test: read all 20 in 2 minutes. Dates: Mon, Wed, Fri, Sun.',
        },
      },
      { pause: 'Вопросы? Any questions about your plan or your twenty items? Ask me — hold V to talk, or type it.' },
      { say: 'Good. Finish the plan today as your homework, so that next time you can start building at once.' },
    ],
    recap: [
      'The project: a double-sided pocket guide with the letters that fool you, twenty words and phrases, and a one-minute recording.',
      'Start with a reason, then pick only the twenty items you will really use this month: greetings, manners, about you, things, signs.',
      'A goal must be checkable: read twenty cards in two minutes, stress right; say your introduction in under a minute.',
      'Schedule four sittings of about thirty minutes and put them on your real calendar.',
    ],
    words: [
      { term: 'я учу русский язык', means: 'I am learning Russian', say: 'yah oo-CHOO ROO-skee yee-ZIHK' },
      { term: 'учу', means: 'I am learning', say: 'oo-CHOO' },
      { term: 'русский язык', means: 'the Russian language', say: 'ROO-skee yee-ZIHK' },
      { term: 'план', means: 'plan', say: 'plahn' },
      { term: 'цель', means: 'goal, aim', say: 'tsehl' },
      { term: 'список', means: 'list', say: 'SPEE-sahk' },
      { term: 'карточка', means: 'a card', say: 'KAHR-tahch-kah' },
      { term: 'слово', means: 'word', say: 'SLOH-vah' },
      { term: 'фраза', means: 'phrase', say: 'FRAH-zah' },
      { term: 'ровно двадцать', means: 'exactly twenty', say: 'ROHV-nah DVAHT-tsaht' },
    ],
    homework: {
      deed: 'Write your one-page project plan and book four sittings',
      how: '1. Write your reason for learning Russian in one sentence. 2. List your twenty items in five groups: greetings, manners, about you, things in your life, signs. Use the lists from Lessons 4, 5, 7 and 9. 3. Write your test: read all twenty in two minutes with the stress right, and say your introduction in under a minute. 4. Put four dates for the four sittings on your real calendar. 5. Keep the page: it is the first part of your portfolio.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'russ101-14',
    title: 'Project, step 2: build your guide and record it',
    minutes: 13,
    goals: [
      'Make both sides of your card, with memory hooks and the stress marked',
      'Write your introduction in Cyrillic and learn it by heart',
      'Record a first take and note what to fix',
    ],
    steps: [
      {
        say: 'Привет! You have a plan. Today you build the card and make your first recording. Thirty focused minutes is enough to finish a draft.',
        board: {
          title: 'RUSS 101 · Lesson 14: Build your guide',
          lines: [
            'Side A: the letters that fool you, each with a hook',
            'Side B: twenty items, stress marked',
            'Your introduction, written in Cyrillic',
            'A first recording',
          ],
        },
      },
      { say: 'Start with side A. Pick the letters that gave you trouble: for most students, the false friends and the hissers. Do not copy all 33.' },
      {
        say: 'Next to each letter, put a memory hook: a picture or a word that makes it stick. A silly hook beats a perfect one, because you will remember it.',
        board: {
          title: 'Memory hooks',
          lines: [
            'Р = r: the P that rolls, like a river: река',
            'Н = n: the H with a nose: нос',
            'С = s: a snake’s curve: сок',
            'Д = d: a house on stilts: дом',
            'Ж = zh: a beetle with six legs: жук',
          ],
        },
      },
      { phrase: { text: 'река, нос, сок, дом, жук', say: 'ree-KAH, nohs, sohk, dohm, zhook', means: 'a river, a nose, juice, a house, a beetle' } },
      { say: 'Mark the stress with a capital letter, or with an accent mark over the vowel, as dictionaries do. Pick one way and keep to it on every card.' },
      { say: 'Now side B. Write each of your twenty with three things: the Cyrillic, the sound in plain letters, and the meaning. Mark the stress with a capital.' },
      { phrase: { text: 'Привет! До свидания!', say: 'pree-VYET! dah svee-DAH-nee-yah', means: 'Hi! Goodbye!' } },
      { phrase: { text: 'молоко, вода, хлеб', say: 'mah-lah-KOH, vah-DAH, khlyep', means: 'milk, water, bread' } },
      {
        say: 'Use the sound rules from this class when you write the sound. This is where your practice pays off. Here are the ones to check each entry against.',
        board: {
          title: 'Check each entry against',
          lines: [
            'Unstressed о says ah, unstressed е says ee',
            'Final б в г д ж з go quiet: хлеб = khlyep',
            'Before a voiceless sound в says f: автобус',
            'After ж and ш, и says ih and ё says o',
          ],
        },
      },
      { phrase: { text: 'кофе, футбол, метро', say: 'KOH-fyeh, foot-BOHL, mee-TROH', means: 'coffee, soccer, the subway' } },
      { speak: { text: 'хлеб, автобус, машина', say: 'khlyep, ahf-TOH-boos, mah-SHIH-nah', means: 'bread, a bus, a car' } },
      {
        check: {
          ask: 'You write the sound of друг on your card. Which is right?',
          replies: ['droog', 'drook', 'drog'],
          right: 1,
          why: 'A final г goes quiet and sounds like к: drook. Spell it with г, and write the sound as you say it.',
        },
      },
      {
        say: 'Now your introduction, the heart of the card. Write it in Cyrillic, short enough to say in under a minute. Mine is five sentences.',
        board: {
          title: 'A model introduction',
          lines: [
            'Здравствуйте!',
            'Меня зовут Дэн.',
            'Я учу русский язык.',
            'Очень приятно. Спасибо!',
          ],
        },
      },
      { speak: { text: 'Здравствуйте! Меня зовут Дэн.', say: 'ZDRAST-vooy-tyeh! mee-NYAH zah-VOOT dehn', means: 'Hello! My name is Dan.' } },
      { speak: { text: 'Я учу русский язык. Очень приятно. Спасибо!', say: 'yah oo-CHOO ROO-skee yee-ZIHK. OH-chyen pree-YAHT-nah. spah-SEE-bah', means: 'I am learning Russian. Nice to meet you. Thanks!' } },
      { say: 'Keep a pile for the words you miss. A missed card goes back in the pile, and a card you know leaves it. The pile gets smaller every day.' },
      { say: 'Learn it by heart with spaced practice: today, tomorrow and in three days. Short, repeated sessions beat one long one, and take only minutes.' },
      {
        check: {
          ask: 'You have thirty minutes of study time this week. Which plan helps you remember the card most?',
          replies: ['One thirty-minute session', 'Three ten-minute sessions on different days', 'Read it once and hope'],
          right: 1,
          why: 'Spacing works: you forget a little between sessions, and recalling it makes it stick. Three short sessions on different days beat one long one.',
        },
      },
      { say: 'Use a timer: twenty-five minutes of work, then a break. A small steady block finishes faster than a long, unfocused evening.' },
      { say: 'Then record a first take on your phone. Read from the card, slowly. Do not aim for perfect: a first take only has to exist, to be improved.' },
      {
        lab: {
          title: 'Dasha checks the draft card',
          at: 1,
          intro: 'Come to the alphabet blocks. Dasha has a draft pocket guide for you to read, and some of its entries need help.',
          steps: [
            {
              do: 'Read the hook for the letter Р',
              ask: 'The card says “Р = p, like a pond.” What is wrong?',
              replies: ['Nothing', 'Р is r, not p', 'Р is not a letter'],
              right: 1,
              why: 'Р is the false friend: it says r. A hook should always teach the real sound. Write “Р = r, like a river: река.”',
            },
            { do: 'Read the entry «молоко = MAH-lah-koh»', see: 'The stress is on the wrong syllable. It is mah-lah-KOH, with the stress on the last. Dasha circles it in pencil.' },
            {
              do: 'Read the entry «Дэн = Ден»',
              ask: 'Which spelling should the card give for Dan?',
              replies: ['Дэн', 'Ден', 'Дан'],
              right: 0,
              why: 'Дэн. The э keeps the д hard. Ден would say dyen, and Дан would say dahn.',
            },
            { do: 'Record the introduction aloud', see: 'You read it once for Dasha. She says: «Хорошо!» and marks two words to fix. A first take only has to exist.' },
          ],
          record: 'Write the draft of your introduction in Cyrillic, with the sound under it.',
          after: 'A draft with errors is normal. You found them yourself, and that is exactly the job of the next sitting.',
        },
      },
      { translate: { ask: 'Write in Cyrillic: the word read “ree-KAH” (a river).', accept: ['река', 'reka'], hint: 'It starts with the false friend Р and ends in а.' } },
      { translate: { ask: 'Write in Russian: Hello! My name is Dan.', accept: ['Здравствуйте! Меня зовут Дэн.', 'zdravstvuyte menya zovut den', 'zdravstvuyte menya zovut dehn', 'zdravstvuite menia zovut den'], hint: 'A greeting, then Меня зовут, then the name with э.' } },
      {
        listen: {
          text: 'Меня зовут Дэн. Я учу русский язык.',
          ask: 'What did Dan say?',
          replies: ['He teaches Russian', 'He is learning Russian', 'He is from Russia'],
          right: 1,
          why: 'Я учу русский язык is “I am learning Russian.” Меня зовут Дэн gave his name first.',
        },
      },
      {
        explain: {
          ask: 'Explain how you build the card and how you will learn it, in your own words.',
          look: ['stress', 'sound', 'hook', 'spaced', 'record'],
          model: 'Side A holds the tricky letters with a memory hook each; side B holds twenty items with Cyrillic, sound and stress. I learn my introduction in short sessions on different days and record a first take.',
        },
      },
      { pause: 'Вопросы? Any questions about building the card, the hooks or the recording? Ask me — hold V to talk, or type it.' },
      { say: 'Make the draft today. Next time you test it hard, find the mistakes, and fix them. Mistakes found now cost nothing.' },
    ],
    recap: [
      'Side A holds the tricky letters, each with a silly memory hook that teaches the real sound; side B holds twenty items.',
      'Write each item with the Cyrillic, the sound in plain letters with the stress in capitals, and the meaning.',
      'Check every entry against the sound rules: unstressed о and е, final voiced letters, в before a voiceless sound, ж and ш.',
      'Write a short introduction in Cyrillic, practice it on three different days, and record a first take.',
    ],
    words: [
      { term: 'река', means: 'river', say: 'ree-KAH' },
      { term: 'нос', means: 'nose', say: 'nohs' },
      { term: 'сок', means: 'juice', say: 'sohk' },
      { term: 'дом', means: 'house', say: 'dohm' },
      { term: 'жук', means: 'beetle', say: 'zhook' },
      { term: 'молоко', means: 'milk', say: 'mah-lah-KOH' },
      { term: 'вода', means: 'water', say: 'vah-DAH' },
      { term: 'хлеб', means: 'bread', say: 'khlyep' },
      { term: 'друг', means: 'friend (a man)', say: 'drook' },
      { term: 'очень приятно', means: 'nice to meet you', say: 'OH-chyen pree-YAHT-nah' },
    ],
    homework: {
      deed: 'Build both sides of your guide and record a first take',
      how: '1. On a card or in a phone note, make side A: your six to eight trickiest letters, each with a memory hook and a real word. 2. Make side B: your twenty items from the plan, each with the Cyrillic, the sound with the stress in capitals, and the meaning. 3. Write your introduction in Cyrillic, with the sound. 4. Read it aloud three times, then record a first take on your phone. 5. Mark two things you want to fix. Keep the card and the recording.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'russ101-15',
    title: 'Project, step 3: test your guide, find mistakes, improve it',
    minutes: 13,
    goals: [
      'Test your card honestly and sort your mistakes by type',
      'Compare your recording with a native speaker’s and fix the top three errors',
      'Get feedback from a real person, safely',
    ],
    steps: [
      {
        say: 'Здравствуйте! You have a draft. Today you test it the way a careful professional tests their own work, then you fix what you find.',
        board: {
          title: 'RUSS 101 · Lesson 15: Test and improve',
          lines: [
            'Test the card against your goal',
            'Sort your mistakes by type',
            'Compare with a native speaker’s recording',
            'Ask a real person, and stay safe',
          ],
        },
      },
      { say: 'First the test you wrote in Lesson 13. Cover the sound and the meaning. Read each of the twenty items aloud against a clock. Be strict with yourself.' },
      { speak: { text: 'вода, молоко, хлеб, друг, дом', say: 'vah-DAH, mah-lah-KOH, khlyep, drook, dohm', means: 'water, milk, bread, a friend, a house' } },
      {
        say: 'Keep an error log. For each miss, write the word and the type of mistake. The types are the ones you have practiced. A pattern tells you what to fix.',
        board: {
          title: 'Mistake types',
          lines: [
            'False friend: В Н Р С У Х read as English',
            'Stress: put on the wrong syllable',
            'Unstressed о or е not shrunk',
            'Final or before-voiceless sound not changed',
            'Hard and soft: ы and и, ь, ж and ш',
          ],
        },
      },
      { phrase: { text: 'ошибка, ошибки', say: 'ah-SHIHP-kah, ah-SHIHP-kee', means: 'a mistake, mistakes' } },
      {
        say: 'Write each test on one line, with the date, the time, the number you missed and the top type of mistake. You will watch it improve.',
        board: {
          title: 'Your score sheet',
          lines: [
            'Date · time to read twenty · number missed',
            'Top type of mistake this time',
            'What I will fix before the next test',
            'The line gets shorter every day',
          ],
        },
      },
      { say: 'Most students find their mistakes cluster. Three or four words account for most errors. Fix the pattern, not each word one at a time.' },
      {
        check: {
          ask: 'Your log shows five misses: five words where you did not shrink an unstressed о. What do you fix?',
          replies: ['Each word by itself', 'The one rule: unstressed о says ah', 'Nothing, five is normal'],
          right: 1,
          why: 'One rule explains all five. Fix the rule, rehearse it on those words, and test again. Fixing patterns is faster than fixing words.',
        },
      },
      {
        say: 'Compare with a native speaker. Look up your words on Wiktionary or Forvo, listen, and play your recording straight after. Compare the stress first.',
        board: {
          title: 'Compare with a native speaker',
          lines: [
            'Play a native recording (Wiktionary, Forvo)',
            'Then play your own',
            'Check: stress, then vowels, then the end of the word',
            'Fix the top three, record again',
          ],
        },
      },
      { phrase: { text: 'хорошо, правильно', say: 'khah-rah-SHOH, PRAH-veel-nah', means: 'good, correct' } },
      { phrase: { text: 'Повторите, пожалуйста.', say: 'pahf-tah-REE-tyeh, pah-ZHAH-loo-stah', means: 'Please repeat.' } },
      { speak: { text: 'Повторите, пожалуйста. Медленнее.', say: 'pahf-tah-REE-tyeh, pah-ZHAH-loo-stah. MYED-lee-nyeh-yeh', means: 'Please repeat. More slowly.' } },
      { say: 'Make the test hard on purpose. Shuffle the cards, so that you are reading each one, not remembering the order they come in.' },
      { speak: { text: 'Простите за ошибки.', say: 'prah-STEE-tyeh zah ah-SHIHP-kee', means: 'Sorry for the mistakes.' } },
      { phrase: { text: 'Спасибо за помощь.', say: 'spah-SEE-bah zah POH-mahshch', means: 'Thanks for the help.' } },
      { say: 'Then ask a real person. A Russian speaker, a tutor or a language-exchange partner can hear what you cannot. One listener beats ten rereadings.' },
      {
        say: 'Stay safe when you ask. Use a first name only. Never share an address, a school, a workplace or a phone number, and never meet someone alone.',
      },
      {
        check: {
          ask: 'You find a language-exchange partner online. They ask for your home address “to send flashcards.” What do you do?',
          replies: ['Send it, they seem nice', 'Decline, and keep chatting only on the platform', 'Send your school’s address instead'],
          right: 1,
          why: 'Never share where you live, learn or work with someone online. Decline politely, keep to the platform’s own chat, and report anyone who pushes.',
        },
      },
      { say: 'Expect the same errors to return for a few days. That is normal. Test again the next day, because a fix is not fixed for good the first time.' },
      { say: 'If nobody is handy, record yourself and listen the next day. A fresh ear catches what a tired one missed. Then fix, and test again.' },
      {
        lab: {
          title: 'The error hunt',
          at: 0,
          intro: 'Come to the demonstration table. A draft guide lies open with some mistakes in it. Find them as you would on your own card.',
          steps: [
            {
              do: 'Check the entry «автобус = av-TOH-boos»',
              ask: 'What is wrong with the sound?',
              replies: ['The stress is wrong', 'The в should say f: ahf-TOH-boos', 'It should be spelled апто'],
              right: 1,
              why: 'Before a voiceless т the в goes quiet and says f: ahf-TOH-boos. It is a sound rule, written nowhere in the spelling.',
            },
            {
              do: 'Check the entry «жёлтый = ZHYOL-tihy»',
              ask: 'What is wrong?',
              replies: ['Nothing', 'After ж the ё says o, not yo', 'The stress is wrong'],
              right: 1,
              why: 'Ж is always hard, so ё says plain o: ZHOHL-tihy. Writing yo is a very common mistake.',
            },
            { do: 'Check the entry «магазин = a magazine»', see: 'A false cousin. магазин is a shop; a magazine is журнал. Dasha crosses it out and writes the correct meaning above. She says: «Ошибка найдена!» Mistake found!' },
            {
              do: 'Log the three mistakes',
              ask: 'Which type of mistake is the first one?',
              replies: ['A false friend', 'Unstressed о', 'A sound rule before a voiceless sound'],
              right: 2,
              why: 'The в before т is the sound rule from Lesson 7. Logging each by type shows you which rule to practice most.',
            },
          ],
          record: 'Write your top three mistakes, each with its type and the fix.',
          after: 'Finding mistakes is the skill, not a failure. You found three in someone else’s card; now find yours.',
        },
      },
      { translate: { ask: 'Write in Russian: Sorry for the mistakes.', accept: ['Простите за ошибки.', 'prostite za oshibki'], hint: 'Three words, starting with the polite Прос-.' } },
      { translate: { ask: 'Write in Russian: Please repeat.', accept: ['Повторите, пожалуйста.', 'Повторите пожалуйста', 'povtorite pozhaluysta', 'povtorite pozhaluista', 'povtorite pozhalujsta'], hint: 'The first word starts with по and has an ф sound in the middle.' } },
      {
        listen: {
          text: 'Простите за ошибки.',
          ask: 'What did he say?',
          replies: ['Thanks for the help.', 'Sorry for the mistakes.', 'Please repeat.'],
          right: 1,
          why: 'Простите за ошибки is “sorry for the mistakes.” You will say it often while you are learning, and nobody minds.',
        },
      },
      {
        note: {
          prompt: 'Write your error log: your three most common mistakes, the type of each, and how you will fix it.',
          example: '1. Unstressed о not shrunk, so rule drill. 2. Final г and д said as g and d, so друг and сад. 3. ё after ж said yo.',
        },
      },
      { pause: 'Вопросы? Any questions about testing, the error log or asking a real person? Ask me — hold V to talk, or type it.' },
      { say: 'Fix the top three, record again and run the test once more. Next time we finish the project and learn how to show it.' },
    ],
    recap: [
      'Test your card against your own goal, with a clock, and keep an error log by type: false friend, stress, unstressed vowel, final sound, hard and soft.',
      'Fix the pattern, not each word: one rule often explains many misses.',
      'Compare your recording with a native speaker’s (Wiktionary, Forvo): stress first, then vowels, then word endings.',
      'Ask a real person for feedback, safely: first name only, no address, school or workplace, no meeting alone.',
    ],
    words: [
      { term: 'ошибка', means: 'mistake', say: 'ah-SHIHP-kah' },
      { term: 'ошибки', means: 'mistakes', say: 'ah-SHIHP-kee' },
      { term: 'простите за ошибки', means: 'sorry for the mistakes', say: 'prah-STEE-tyeh zah ah-SHIHP-kee' },
      { term: 'повторите', means: 'please repeat', say: 'pahf-tah-REE-tyeh' },
      { term: 'медленнее', means: 'more slowly', say: 'MYED-lee-nyeh-yeh' },
      { term: 'правильно', means: 'correct, right', say: 'PRAH-veel-nah' },
      { term: 'жёлтый', means: 'yellow', say: 'ZHOHL-tihy' },
      { term: 'автобус', means: 'bus', say: 'ahf-TOH-boos' },
      { term: 'магазин', means: 'shop', say: 'mah-gah-ZEEN' },
      { term: 'журнал', means: 'magazine', say: 'zhoor-NAHL' },
    ],
    homework: {
      deed: 'Test your guide, log your mistakes and record a second take',
      how: '1. Cover the sound and the meaning on side B and read all twenty items aloud against a clock. Write down every miss. 2. Sort the misses into types and find your top three. 3. Listen to native recordings of those words on Wiktionary or Forvo, then play your own. 4. Fix the card, then record a second take. 5. If you can, ask a Russian speaker, a tutor or a language partner to listen, sharing only your first name. Keep the log and both recordings.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'russ101-16',
    title: 'Project, step 4: finish it, show it, and name it honestly',
    minutes: 13,
    goals: [
      'Finish your pocket guide and show it to a real person',
      'Describe your Russian honestly on a résumé, in a portfolio and in an interview',
      'Choose what to learn next and make it a habit',
    ],
    steps: [
      {
        say: 'Здравствуйте! This is the last step. Today you finish the guide, show it to someone, and learn how to describe what you can do, honestly and well.',
        board: {
          title: 'RUSS 101 · Lesson 16: Finish and show',
          lines: [
            'Finish: the final card and recording',
            'Show it to a real person',
            'Name it on a résumé, in a portfolio, in an interview',
            'Decide what to learn next',
          ],
        },
      },
      { say: 'Before you show it, give yourself credit. You planned, built, tested and fixed. Most people never get past step one of a project.' },
      { say: 'Finishing is a skill. Run your test from Lesson 13 one last time. If you pass, you are done. If not, fix one thing and run it again.' },
      { speak: { text: 'Здравствуйте! Меня зовут Дэн. Я учу русский язык.', say: 'ZDRAST-vooy-tyeh! mee-NYAH zah-VOOT dehn. yah oo-CHOO ROO-skee yee-ZIHK', means: 'Hello! My name is Dan. I am learning Russian.' } },
      { say: 'Make the final recording. Stand up, take a breath, and say your introduction at a calm pace. One clean take is enough.' },
      { phrase: { text: 'Очень приятно. Спасибо!', say: 'OH-chyen pree-YAHT-nah. spah-SEE-bah', means: 'Nice to meet you. Thanks!' } },
      { speak: { text: 'Очень приятно. Спасибо!', say: 'OH-chyen pree-YAHT-nah. spah-SEE-bah', means: 'Nice to meet you. Thanks!' } },
      { phrase: { text: 'Приходите ещё!', say: 'pree-khah-DEE-tyeh yee-SHCHOH', means: 'Come again!' } },
      { phrase: { text: 'До свидания!', say: 'dah svee-DAH-nee-yah', means: 'Goodbye!' } },
      { say: 'Then show it to a real person: a friend, a relative, a teacher or a partner. Give them sixty seconds, say your introduction, and ask what they heard.' },
      {
        say: 'Now to naming it. The golden rule for describing a language is honesty. Employers can test you in five minutes, and an overclaim costs trust.',
        board: {
          title: 'Naming your level honestly',
          lines: [
            'Standard scale: A1 beginner, A2 … up to C2',
            'You are a beginner: say A1 or “beginner”',
            'Say what you can do: read Cyrillic, greet, introduce',
            'Never write “fluent” or “conversational”',
          ],
        },
      },
      { phrase: { text: 'Я немного говорю по-русски.', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROO-skee', means: 'I speak a little Russian.' } },
      {
        check: {
          ask: 'After one beginner course, which résumé line is honest and useful?',
          replies: ['Russian: fluent', 'Russian: beginner (A1), reads Cyrillic, can greet and introduce myself', 'Russian: conversational'],
          right: 1,
          why: 'It names the level and what you can do. “Fluent” and “conversational” are claims a Russian speaker could test in a minute.',
        },
      },
      {
        say: 'Put the project to work. In a portfolio, show the card and link the recording. Share your voice only with people you choose.',
        board: {
          title: 'Where it goes',
          lines: [
            'Résumé: one line, level and what you can do',
            'Portfolio: a photo of the card, the recording',
            'Interview: a twenty-second story',
            'Keep the sharing set to people you choose',
          ],
        },
      },
      {
        say: 'Put four things in one folder, so you can show your whole project in a minute. Here is what goes in it.',
        board: {
          title: 'Your portfolio folder',
          lines: [
            '1. The plan page: reason, twenty items, the test',
            '2. The finished card, side A and side B',
            '3. The final recording',
            '4. The error log and what you fixed',
          ],
        },
      },
      { say: 'Keep the résumé line short and let the folder do the talking. One line and a link are worth more than a paragraph of claims.' },
      {
        say: 'In an interview, tell it as a short story: what you built, why, and what you learned. “I made a pocket guide and learned from my mistakes.”',
      },
      {
        check: {
          ask: 'In an interview you are asked about your Russian. Which answer is strongest?',
          replies: ['I am basically fluent', 'I am a beginner. I built a pocket guide, tested it and fixed my errors', 'I would rather not talk about it'],
          right: 1,
          why: 'Honest, specific and with a result. It shows you can finish a project and learn from errors, which employers value more than the language itself.',
        },
      },
      { speak: { text: 'До свидания!', say: 'dah svee-DAH-nee-yah', means: 'Goodbye!' } },
      { say: 'Last, what next. RUSS 102 teaches Everyday Life in Russian: he, she, my, and I have. Study ten minutes a day. Short and daily beats long and rare.' },
      {
        lab: {
          title: 'The show-and-tell',
          at: 2,
          intro: 'Come to the kiosk. Aunt Zina has agreed to hear your introduction, and then give you honest feedback.',
          steps: [
            { do: 'Say your introduction to Aunt Zina', see: 'You say it calmly. She listens and nods: «Хорошо!» Then she gently corrects your stress on one word. A good listener is a gift.' },
            {
              do: 'Ask her to say it slower',
              ask: 'Which line asks her to speak more slowly?',
              replies: ['Говорите медленнее, пожалуйста.', 'Спасибо за звонок.', 'Вот ваш ключ.'],
              right: 0,
              why: 'Говорите медленнее, пожалуйста is “please speak more slowly.” You learned it with the phone script.',
            },
            {
              do: 'Describe your level to her',
              ask: 'Which sentence is true for you after this class?',
              replies: ['Я говорю по-русски свободно.', 'Я немного говорю по-русски.', 'Я не знаю русский.'],
              right: 1,
              why: 'Я немного говорю по-русски: I speak a little Russian. The first claims fluency, and the last says you know none.',
            },
            { do: 'Thank her and say goodbye', see: 'You say «Спасибо!» and «До свидания!» Aunt Zina waves: «Приходите ещё!» Come again! You have a real guide to show for it.' },
          ],
          record: 'Write the honest two-line summary of your Russian you would give an employer.',
          after: 'A finished project, a real listener and an honest description. That is what a portfolio is made of.',
        },
      },
      { translate: { ask: 'Write in Russian: I speak a little Russian.', accept: ['Я немного говорю по-русски.', 'ya nemnogo govoryu po russki', 'ya nemnogo govoryu po-russki', 'ia nemnogo govoriu po-russki'], hint: 'Five words, starting with я. The last is по-русски.' } },
      { translate: { ask: 'Write in Russian: Goodbye!', accept: ['До свидания!', 'do svidaniya', 'do svidanija', 'do svidaniia'], hint: 'Two words. The first is just до.' } },
      {
        listen: {
          text: 'Приходите ещё!',
          ask: 'What did Aunt Zina say?',
          replies: ['Come again!', 'Goodbye!', 'Here you go.'],
          right: 0,
          why: 'Приходите ещё is “come again.” Aunt Zina says it to every customer she likes.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would describe your Russian honestly on a résumé and in an interview.',
          look: ['beginner', 'A1', 'honest', 'project', 'can do'],
          model: 'I would say beginner, A1, and what I can do: read Cyrillic, greet and introduce myself. In an interview I would describe the pocket guide I built, how I tested it and what I fixed.',
        },
      },
      { pause: 'Вопросы? Any questions about showing your project or what to study next? Ask me — hold V to talk, or type it.' },
      { say: 'До свидания, and well done. You can read a new alphabet and finish a real project. See you in RUSS 102, stress on the right syllable!' },
    ],
    recap: [
      'Finish by running your own test, recording one clean take, and showing the guide to a real person.',
      'Describe your Russian honestly: beginner or A1, plus what you can do (read Cyrillic, greet, introduce yourself); never claim fluency.',
      'A portfolio shows the card and a link to the recording; an interview story says what you built, how you tested it and what you fixed.',
      'Keep learning ten minutes a day, starting with RUSS 102, Everyday Life in Russian.',
    ],
    words: [
      { term: 'я немного говорю по-русски', means: 'I speak a little Russian', say: 'yah nee-MNOH-gah gah-vah-RYOO pah-ROO-skee' },
      { term: 'очень приятно', means: 'nice to meet you', say: 'OH-chyen pree-YAHT-nah' },
      { term: 'спасибо', means: 'thank you', say: 'spah-SEE-bah' },
      { term: 'до свидания', means: 'goodbye', say: 'dah svee-DAH-nee-yah' },
      { term: 'приходите ещё', means: 'come again', say: 'pree-khah-DEE-tyeh yee-SHCHOH' },
      { term: 'хорошо', means: 'good, well', say: 'khah-rah-SHOH' },
      { term: 'правильно', means: 'correct', say: 'PRAH-veel-nah' },
      { term: 'медленнее', means: 'more slowly', say: 'MYED-lee-nyeh-yeh' },
      { term: 'учу', means: 'I am learning', say: 'oo-CHOO' },
      { term: 'русский язык', means: 'the Russian language', say: 'ROO-skee yee-ZIHK' },
    ],
    homework: {
      deed: 'Finish your guide, show it to someone and write your résumé line',
      how: '1. Run your test one last time: twenty items in two minutes, stress right. 2. Make a final recording of your introduction. 3. Show the card and play the recording to a real person, and note one thing they said. 4. Write an honest résumé line (level and what you can do) and a twenty-second interview story. 5. Save the card, the recording, the plan and the error log in one folder, and write the date for your next ten-minute practice.',
      link: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages',
    },
  },
];

export const EXAM = [
  {
    ask: 'How do you read the Russian word НОС, a nose?',
    replies: ['hos', 'pos', 'nohs', 'noch'],
    right: 2,
    why: 'Н is an n and С is an s. The word is “nohs.” Reading Н as an English H is the classic false friend.',
  },
  {
    ask: 'What sound does the letter Х make?',
    replies: ['ks, as in “box”', 'kh, a breath from the back of the mouth', 'h, as in “hat”', 'ch, as in “church”'],
    right: 1,
    why: 'Х is kh, like the ch in Bach. It is not an English X. Ч is the letter for ch.',
  },
  {
    ask: 'Which of these letters looks like an English letter but says something different?',
    replies: ['А', 'М', 'Т', 'Р'],
    right: 3,
    why: 'Р looks like P but says r. А, М and Т sound just like a, m and t.',
  },
  {
    ask: 'Which letter makes the sound “sh,” as in “shut”?',
    replies: ['Ш', 'Ч', 'Ц', 'Ж'],
    right: 0,
    why: 'Ш is sh. Ч is ch, Ц is ts and Ж is zh, as in “measure.”',
  },
  {
    ask: 'What does the soft sign ь do?',
    replies: ['It says “ee”', 'It has no sound and softens the letter before it', 'It says “b”', 'It marks the stressed syllable'],
    right: 1,
    why: 'ь has no sound of its own: it softens the consonant before it, as in день. The stress is never written in normal text.',
  },
  {
    ask: 'Where does the stress fall in молоко, “milk”?',
    replies: ['The first syllable', 'The middle syllable', 'The last syllable', 'It has no stress'],
    right: 2,
    why: 'The stress is on the last syllable: mah-lah-KOH. Every Russian word has exactly one stressed syllable.',
  },
  {
    ask: 'How does the first о of вода, “water,” sound?',
    replies: ['oh, as in “go”', 'ee', 'yo', 'a, a weak ah'],
    right: 3,
    why: 'It is unstressed, so it shrinks to a short ah: vah-DAH. Only a stressed о says oh.',
  },
  {
    ask: 'You meet your friend’s grandmother for the first time. Which greeting is best?',
    replies: ['Здравствуйте!', 'Привет!', 'Пока!', 'Спасибо!'],
    right: 0,
    why: 'Older people and strangers get the polite hello: Здравствуйте. Привет is casual, пока means bye and спасибо thank you.',
  },
  {
    ask: 'Which says “My name is Dan”?',
    replies: ['Как вас зовут, Дан?', 'Меня зовут Дан.', 'Пока, Дан.', 'Спасибо, Дан.'],
    right: 1,
    why: 'Меня зовут + a name. Как вас зовут asks the question, and the other two say goodbye and thanks.',
  },
  {
    ask: 'The word хлеб, “bread,” is written with б at the end. How is it said?',
    replies: ['khleb, with a b', 'khlev, with a v', 'khlyep, with a p', 'khlyem, with an m'],
    right: 2,
    why: 'A final б goes quiet and sounds like п: khlyep. You still write the б.',
  },
  {
    ask: 'How many syllables does the word университет have?',
    replies: ['Four', 'Six', 'Five', 'Seven'],
    right: 2,
    why: 'Count the vowel letters: у, и, е, и, е. That is five syllables: oo-nee-veer-see-TYET, with the stress on the last.',
  },
  {
    ask: 'How do you say the second syllable of машина, “a car”?',
    replies: ['SHEE, with a soft vowel', 'SHIH, a hard flat vowel', 'SHYEE', 'SHEH'],
    right: 1,
    why: 'Ш is always hard, so the written и after it says ih: mah-SHIH-nah. Only ч and щ keep и as ee.',
  },
  {
    ask: 'A bus sign says АВТОБУС. How is the в said?',
    replies: ['v, as written', 'w', 'b', 'f, because т follows'],
    right: 3,
    why: 'Before a voiceless sound, a voiced letter goes quiet: в says f. So автобус is ahf-TOH-boos.',
  },
  {
    ask: 'Which spelling gives the English name Dan the right hard d sound in Russian?',
    replies: ['Дэн', 'Ден', 'Дан', 'Дин'],
    right: 0,
    why: 'Дэн. The э keeps the д hard. Ден would say dyen, Дан would say dahn, and Дин would say deen.',
  },
  {
    ask: 'At a hotel desk the booking says DMITRY, but the passport’s Latin line says DMITRII. What do you do?',
    replies: ['Use DMITRY, as in the booking', 'Copy DMITRII and tell a supervisor about the difference', 'Choose the one that looks more English', 'Ask a coworker to guess'],
    right: 1,
    why: 'The passport is the official document. Copy it exactly and report the mismatch rather than guess.',
  },
  {
    ask: 'A Russian-speaking customer talks too fast for you at the counter. Which line do you use first?',
    replies: ['Хорошего дня!', 'Вот ваш ключ.', 'Меня зовут Дэн.', 'Повторите, пожалуйста.'],
    right: 3,
    why: 'Повторите, пожалуйста asks politely for a repeat. The others are a goodbye, a handing-over line and a name.',
  },
  {
    ask: 'A food label says: годен до 03.04.2028. Which date is that?',
    replies: ['March 4, 2028', 'April 3, 2028', 'April 3, 2038', 'March 4, 2038'],
    right: 1,
    why: 'Russian dates go day, month, year: 3 April 2028. Reading it the U.S. way gives March 4, a costly mistake in a stockroom.',
  },
  {
    ask: 'A translation tool turned your email to a new vendor into Russian starting with «Привет!». What is the best next step?',
    replies: ['Send it', 'Delete the greeting', 'Translate it back to check, then change it to Здравствуйте!', 'Start the email in English'],
    right: 2,
    why: 'Привет is casual. A new vendor gets the polite Здравствуйте!, and a back-translation helps you check meaning and tone without being fluent.',
  },
  {
    ask: 'You are planning your pocket guide. Which is the best goal to write down?',
    replies: ['Read my twenty cards in two minutes with the stress right', 'Become good at Russian', 'Learn all of Russian', 'Make the card look nice'],
    right: 0,
    why: 'It has a number, a time and a result that you can check yourself. The others are wishes or cannot be measured.',
  },
  {
    ask: 'Your error log shows that you keep saying the final г of друг as g and the final д of сад as d. What is the best fix?',
    replies: ['Give up on the card', 'Learn each word separately', 'Ignore it, it is only two words', 'Learn the rule: a final voiced letter goes quiet, then drill it'],
    right: 3,
    why: 'One rule explains many misses: a final г says к and a final д says т. Fix the pattern, drill it and test again.',
  },
];
