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
];
