// ARAB 102 — Everyday Life & Reading Arabic Script. Professor Rania Sabbagh,
// the Alif Room in the Jasmine Court. The second Arabic class: how the letters
// join into words (four shapes of a letter, the ligature لا), the short-vowel
// marks, the doubling mark, tanwīn, and "the" with its sun and moon letters,
// the first sentences (no word for "is": أنا طالب, هذا بيت, هذه مدينة; the
// difference between "a big house" and "the house is big"), and the family
// with "my" and "your" (أبي, أمي, أخي, أختي; ة turning into ت before an
// ending). Modern Standard Arabic, as in ARAB 101. Romanization: ā ī ū long
// vowels, ḥ ṣ ḍ ṭ ẓ the throat and heavy letters, ʿ the ʿayn, ’ the hamza.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab102-1',
    title: 'One letter, four shapes: how Arabic letters join',
    minutes: 13,
    goals: [
      'Recognize a letter’s four shapes: alone, start, middle and end',
      'Read joined words letter by letter, from the right',
      'Read simple shop signs such as مطعم and مكتبة',
    ],
    steps: [
      {
        say: 'مرحبًا, and welcome back. Last time you learned the letters one at a time. Now they hold hands. Real Arabic is written joined up.',
        board: {
          title: 'ARAB 102 · Joining letters',
          lines: [
            'Arabic is written joined, in print and by hand',
            'A letter has up to four shapes:',
            'alone · at the start · in the middle · at the end',
            'Today: read real words and shop signs',
          ],
        },
      },
      { say: 'English has cursive as an option. In Arabic, joined is the normal way: every shop sign, every book, every phone screen joins its letters.' },
      {
        say: 'Take ب. Which shape you see depends on where it stands in the word: alone, at the start, in the middle or at the end.',
        board: {
          title: 'Four shapes of ب',
          lines: [
            'alone     ب',
            'start     بـ    joins to the letter on its left',
            'middle    ـبـ    joins on both sides',
            'end       ـب    joins to the letter on its right',
          ],
        },
      },
      { say: 'The long dash is just the join. The shapes are cousins: the same letter, the same dots, only joined differently.' },
      {
        say: 'A trick that will save you hours: at the start or middle, ب ت ث and also ن and ي shrink to the same little tooth. Only the dots tell them apart.',
        board: {
          title: 'One tooth, five letters',
          lines: [
            'بـ  one dot below      تـ  two dots above',
            'ثـ  three dots above   نـ  one dot above',
            'يـ  two dots below',
            'Read the dots. They are the whole difference.',
          ],
        },
      },
      { phrase: { text: 'بـ   ـبـ   ـب', say: 'bā’ at the start, middle and end · baa', means: 'the same letter ب in three places' } },
      { say: 'The rule for reading: each letter reaches left to take the next one’s hand. The last letter reaches in from the right and ends the word.' },
      { say: 'Practice by saying letter names right to left as your eye moves: ب، ي، ت: bā’, yā’, tā’. Put together: bayt, a house.' },
      {
        say: 'Build a word: ك + ت + ا + ب. The ك starts, the ت is in the middle, the ا ends the join, and the ب stands alone because alif does not reach forward.',
        board: {
          title: 'Building كِتَاب',
          lines: [
            'كـ + ـتـ + ـا + ب',
            'كتاب   kitāb — book',
            'Two pieces: كتا | ب',
            'Alif never joins forward, so the next letter starts fresh',
          ],
        },
      },
      { say: 'Alif is one of the six letters from ARAB 101 that never join forward: ا د ذ ر ز و. After one of them, you lift the pen. A word can break into pieces.' },
      {
        check: {
          ask: 'In the word بيت (bayt, house), which shape of ب do you see?',
          replies: ['The one at the start: بـ', 'The one at the end: ـب', 'The one in the middle: ـبـ', 'The one alone: ب'],
          right: 0,
          why: 'ب is the first letter of بيت, so it reaches left to the ي: the start shape, بـ.',
        },
      },
      {
        check: {
          ask: 'The word كتاب is written in how many connected pieces?',
          replies: ['One piece', 'Two pieces: كتا | ب', 'Three pieces', 'Four pieces, one per letter'],
          right: 1,
          why: 'ك ت and ا join, but alif does not join forward, so the ب after it starts a new piece. Two pieces.',
        },
      },
      {
        lab: {
          title: 'Reading shop signs with Yasmin',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has copied the signs of the lane outside, and she will show you how to break each into letters.',
          steps: [
            { do: 'Look at the first sign', see: 'Yasmin traces it right to left with the pen: مـ ـطـ ـعـ ـم. “مَطْعَم,” she says: maṭʿam, a restaurant. Four letters, all joined.' },
            {
              do: 'Read the second sign: مخبز',
              ask: 'The letters are م خ ب ز. What do you smell from this shop?',
              replies: ['Fresh bread (a bakery, makhbaz)', 'Books (a bookshop, maktaba)', 'Coffee (a café)'],
              right: 0,
              why: 'مَخْبَز, makhbaz, is a bakery. It is built from the word خبز, khubz, bread, which you met last time.',
            },
            {
              do: 'Read the third: مكتبة',
              ask: 'It begins with مكتـ. You may know that word from كتاب. What is the shop?',
              replies: ['A restaurant', 'A hotel', 'A library or bookshop'],
              right: 2,
              why: 'مَكْتَبَة, maktaba, is a library or bookshop: the place of books (كتاب is “a book”). Yasmin smiles: Arabic words are families.',
            },
            { do: 'Read the fourth: فندق', see: 'F, n, d, q: فُنْدُق, funduq, hotel. The د does not join forward, so the ق stands alone at the end: فند | ق. Yasmin says it is the back-of-the-throat q you practiced last time.' },
          ],
          record: 'Pick one sign and write its letters apart: which shape is each letter in?',
          after: 'Four signs, four words, and you read them. That is how everyone learns: one sign at a time.',
        },
      },
      {
        say: 'One ligature to know: ل followed by ا is always written لا, with the two crossing. You never write them apart. It is the word “no,” too.',
        board: {
          title: 'The ligature لا, and two to watch',
          lines: [
            'ل + ا  →  لا   (always, never ل ا)',
            'لَا   lā — no',
            'كِلَاب   kilāb — dogs',
            'Some change a lot: ه → هـ ـهـ ـه   ع → عـ ـعـ ـع',
          ],
        },
      },
      { say: 'A preview: مطعم, مخبز and مكتبة all begin with م, often “the place of”: food, bread, books. Arabic words come in families.' },
      { say: 'Write each كَلِمَة, “word,” five times, and name each حَرْف, “letter,” in it. Your hand learns the joins faster than your eyes do.' },
      { phrase: { text: 'مَطْعَم', say: 'maṭʿam · MAT-am (heavy t, ʿayn)', means: 'restaurant' } },
      { phrase: { text: 'مَكْتَبَة', say: 'maktaba · mak-TA-ba', means: 'library, bookshop' } },
      { phrase: { text: 'مَخْبَز', say: 'makhbaz · MAKH-baz', means: 'bakery' } },
      { phrase: { text: 'فُنْدُق', say: 'funduq · FOON-dooq', means: 'hotel' } },
      { speak: { text: 'مَطَار', say: 'maṭār · ma-TAAR (heavy t)', means: 'airport' } },
      { speak: { text: 'قَلَم', say: 'qalam · QA-lam', means: 'pen' } },
      { speak: { text: 'شَمْس', say: 'shams · SHAMS', means: 'sun' } },
      { translate: { ask: 'Write in Arabic or romanization: “library” (the place with the books).', accept: ['مكتبة', 'مكتبه', 'مَكْتَبَة', 'maktaba', 'maktabah', 'maktabeh'], hint: 'mak… (from kitāb)' } },
      { translate: { ask: 'Write in Arabic or romanization: “restaurant.”', accept: ['مطعم', 'مَطْعَم', 'matam', 'mataam', 'matʿam', 'maṭʿam', 'mat3am'], hint: 'ma — heavy t — ʿayn — m' } },
      {
        listen: {
          text: 'مَطَار',
          ask: 'You hear a word. Where would you go?',
          replies: ['To the airport', 'To a bakery', 'To a library'],
          right: 0,
          why: 'Maṭār is an airport. Notice the long ā in the middle and the heavy ṭ near the front.',
        },
      },
      {
        check: {
          ask: 'ل and ا are next to each other in a word. How is the pair written?',
          replies: ['ل ا, with a gap', 'ا ل, reversed', 'لا, as one joined shape', 'ال, as in “the”'],
          right: 2,
          why: 'ل followed by ا always fuses into لا. ال written the other way is the word “the,” which we meet next time.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a letter have four shapes, and what stays the same about it?',
          look: ['start', 'middle', 'end', 'join', 'dots'],
          model: 'A letter changes shape with its place in a word (alone, start, middle, end) so it can join its neighbors. Its dots and basic form stay the same.',
        },
      },
      { say: 'Next time: the small marks that tell you the short vowels, and the word “the.” Good work today. You are reading signs.' },
    ],
    recap: [
      'Arabic is always joined; a letter has up to four shapes: alone, start, middle, end.',
      'At the start or middle, ب ت ث ن ي shrink to one tooth, so the dots tell them apart.',
      'ا د ذ ر ز و never join forward, so a word can break into pieces: كتا | ب.',
      'ل + ا is always the one shape لا. Shop signs like مطعم, مخبز, مكتبة and فندق are readable now.',
    ],
    words: [
      { term: 'مَطْعَم (maṭʿam)', means: 'restaurant', say: 'MAT-am' },
      { term: 'مَخْبَز (makhbaz)', means: 'bakery', say: 'MAKH-baz' },
      { term: 'مَكْتَبَة (maktaba)', means: 'library, bookshop', say: 'mak-TA-ba' },
      { term: 'فُنْدُق (funduq)', means: 'hotel', say: 'FOON-dooq' },
      { term: 'مَطَار (maṭār)', means: 'airport', say: 'ma-TAAR' },
      { term: 'قَلَم (qalam)', means: 'pen', say: 'QA-lam' },
      { term: 'شَمْس (shams)', means: 'sun', say: 'SHAMS' },
      { term: 'حَرْف (ḥarf)', means: 'a letter', say: 'HARF' },
      { term: 'كَلِمَة (kalima)', means: 'a word', say: 'ka-LI-ma' },
      { term: 'لَا (lā)', means: 'no', say: 'LAA' },
    ],
    homework: {
      deed: 'Find Arabic writing in real life and take it apart letter by letter',
      how: 'Find five Arabic words: a food package, a shop sign, a street name on a map app, a page of Arabic Wikipedia. For each, write the letters apart and mark which shape each is in. Say the word aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab102-2',
    title: 'Short vowels and marks: fatha, kasra, damma, shadda, ال',
    minutes: 14,
    goals: [
      'Read the three short vowels and the no-vowel mark',
      'Read a doubled letter marked with shadda',
      'Add “the” (ال) and say it right before sun and moon letters',
    ],
    steps: [
      {
        say: 'You know the long vowels, which are letters. Today the short ones: small marks above and below that printed Arabic often leaves out.',
        board: {
          title: 'ARAB 102 · The marks',
          lines: [
            'ـَ  fatḥa — a      ـِ  kasra — i      ـُ  ḍamma — u',
            'ـْ  sukūn — no vowel here',
            'ـّ  shadda — double the letter',
            'ـً  ـٌ  ـٍ  tanwīn — adds -n: -an, -un, -in',
          ],
        },
      },
      { say: 'Why are they left out? Because readers who know the language fill them in. You will learn to as well. Until then, the marks are your training wheels.' },
      {
        say: 'Put a mark on a letter and you have a syllable: بَ is ba, بِ is bi, بُ is bu. The fatḥa and ḍamma sit above the letter, and the kasra sits below.',
        board: {
          title: 'One letter, three vowels',
          lines: [
            'بَ   ba      (fatḥa, above)',
            'بِ   bi      (kasra, below)',
            'بُ   bu      (ḍamma, above, like a small و)',
            'بْ   b       (sukūn: just the sound b)',
          ],
        },
      },
      { phrase: { text: 'بَ   بِ   بُ', say: 'ba  bi  bu · bah, bih (as in “bit”), boo (short, as in “book”)', means: 'the three short vowels' } },
      { speak: { text: 'بَ   بِ   بُ', say: 'ba  bi  bu · bah, bih, boo (short)', means: 'ba, bi, bu, one beat each' } },
      { say: 'Keep them short: one beat. The long ones you know, ا و ي, take two. A short “i” is more like “bit” than “beet.”' },
      {
        say: 'The sukūn, a small circle, says no vowel follows this letter. Read مَكْتَبَة: ma, k with no vowel, then ta, ba: mak-ta-ba. Three syllables.',
        board: {
          title: 'Reading with the marks',
          lines: [
            'مَكْتَبَة   mak-ta-ba — library',
            'بَيْت   bayt — house (ay = fatḥa + ي with sukūn)',
            'يَوْم   yawm — day (aw = fatḥa + و with sukūn)',
          ],
        },
      },
      { phrase: { text: 'بَيْت', say: 'bayt · BAYT (like “bait”)', means: 'house' } },
      { phrase: { text: 'يَوْم', say: 'yawm · YOWM (the ow of “now”, then m)', means: 'day' } },
      {
        say: 'The shadda, a small w-shape above the letter, doubles the consonant: hold it for an extra beat. أُمّ is um-m: mother, with a long, held m.',
        board: {
          title: 'Shadda: double it',
          lines: [
            'أُمّ   umm — mother',
            'مُعَلِّم   muʿallim — teacher (the l is doubled)',
            'A shadda often carries a vowel mark too: ـلِّ is l-li',
            'مُدَرِّس   mudarris — teacher (the r is doubled)',
          ],
        },
      },
      { say: 'In handwriting the marks go on last, over the finished word, like dots. A page can be read without them, but a learner’s page should have them.' },
      { phrase: { text: 'أُمّ', say: 'umm · OOMM (hold the m)', means: 'mother' } },
      { speak: { text: 'مُعَلِّم', say: 'muʿallim · moo-AL-lim (the l is held)', means: 'teacher' } },
      { say: 'And the tanwīn: a doubled mark adds an -n. You know it from شُكْرًا, shukran, and مَرْحَبًا, marḥaban, where -an comes with an extra alif.' },
      {
        say: 'Now “the.” Arabic has no word for “a.” كتاب is “a book,” and ال in front makes it “the book”: الكتاب, al-kitāb. It is written joined to the word.',
        board: {
          title: 'ال: the',
          lines: [
            'كِتَاب   a book      الْكِتَاب   the book',
            'بَيْت   a house      الْبَيْت   the house',
            'قَمَر   a moon      الْقَمَر   the moon',
            'ال is written joined to the word, with no space',
          ],
        },
      },
      {
        say: 'The catch: before some letters the l of ال is not said. It becomes the next letter, doubled. Those are sun letters; the rest are moon letters.',
        board: {
          title: 'Sun letters and moon letters',
          lines: [
            'Sun (14): ت ث د ذ ر ز س ش ص ض ط ظ ل ن',
            'Moon: ا ب ج ح خ ع غ ف ق ك م ه و ي',
            'الشَّمْس  ash-shams     الْقَمَر  al-qamar',
            'النُّور  an-nūr         الْبَيْت  al-bayt',
          ],
        },
      },
      { say: 'A way to remember: sun letters are made with the front of the tongue, where l is, so the l blends in. Most moon letters are made elsewhere.' },
      {
        lab: {
          title: 'Marking the vowels at the table',
          at: 0,
          intro: 'Come to the demonstration table. I have bare words on slates, and a pen with the marks. Together we will fit the marks to the letters.',
          steps: [
            { do: 'Pick up the slate with ب', see: 'I write بَ, then بِ, then بُ. Same letter, three syllables: ba, bi, bu. The shape of the letter does not change. Only the mark does.' },
            {
              do: 'Find the kasra',
              ask: 'Which mark sits BELOW the letter, making the “i” sound?',
              replies: ['The fatḥa (ـَ)', 'The kasra (ـِ)', 'The ḍamma (ـُ)'],
              right: 1,
              why: 'The kasra goes under the letter: بِ is bi. The fatḥa and ḍamma are both written above.',
            },
            {
              do: 'Count the syllables in مَكْتَبَة',
              ask: 'The ك has a sukūn. How many syllables does the word have?',
              replies: ['Two: mak-tab', 'Three: mak-ta-ba', 'Four: ma-ka-ta-ba'],
              right: 1,
              why: 'The sukūn on ك holds its consonant against the next: mak-ta-ba. Three syllables.',
            },
            { do: 'Read the slate: الكتاب', see: 'Al-kitāb: ال is “the,” and its l is said. Now put ال in front of شمس and listen.' },
            {
              do: 'Say ال + شَمْس, “the sun”',
              ask: 'Do you say al-shams, or does the l change?',
              replies: ['Al-shams, with the l', 'Ash-shams: the l turns into sh', 'Alsh-ams'],
              right: 1,
              why: 'Before ش the l turns into sh, and the ش is doubled: الشَّمْس, ash-shams. It is the sun-letter rule.',
            },
          ],
          record: 'Put the three vowels on ب, then ت. Say all six syllables aloud.',
          after: 'The marks are tiny and they matter. Soon you will not need them, but they are how every Arabic child learns.',
        },
      },
      {
        check: {
          ask: 'Which of these keeps the sound of the l in ال, so that you say “al-”?',
          replies: ['الشَّمْس (the sun)', 'الدَّرْس (the lesson)', 'النُّور (the light)', 'الْقَمَر (the moon)'],
          right: 3,
          why: 'ق is a moon letter, so you say al-qamar. ش د and ن are sun letters: ash-shams, ad-dars, an-nūr.',
        },
      },
      { phrase: { text: 'الشَّمْس', say: 'ash-shams · ash-SHAMS', means: 'the sun' } },
      { phrase: { text: 'الْقَمَر', say: 'al-qamar · al-QA-mar', means: 'the moon' } },
      { speak: { text: 'الرَّجُل', say: 'ar-rajul · ar-RA-jul', means: 'the man' } },
      { speak: { text: 'الْبَيْت', say: 'al-bayt · al-BAYT', means: 'the house' } },
      { speak: { text: 'النُّور', say: 'an-nūr · an-NOOR', means: 'the light' } },
      { translate: { ask: 'Write in Arabic or romanization: “the sun.”', accept: ['الشمس', 'الشَّمْس', 'ash-shams', 'ashshams', 'alshams', 'al-shams'], hint: 'ال is spoken as sh here' } },
      { translate: { ask: 'Write in Arabic or romanization: “the book.”', accept: ['الكتاب', 'الْكِتَاب', 'al-kitab', 'alkitab', 'al-kitaab'], hint: 'ال + kitāb' } },
      {
        listen: {
          text: 'الدَّرْس',
          ask: 'You hear ad-dars. Which is it?',
          replies: ['the lesson', 'the door', 'the moon'],
          right: 0,
          why: 'Ad-dars is “the lesson.” The l of ال melts into the د, which is doubled.',
        },
      },
      {
        check: {
          ask: 'What does the shadda (ـّ) on the م in أُمّ tell you?',
          replies: ['The vowel is long', 'The m is said twice as long', 'The word is plural', 'The word is feminine'],
          right: 1,
          why: 'Shadda doubles the consonant: um-m. It does not make the vowel long, and it says nothing about gender or number.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three short vowels with their marks, and the rule for the sun and moon letters, in your own words.',
          example: 'fatḥa a above, kasra i below, ḍamma u above. Sun letters: the l turns into the next letter. Moon letters: the l is said.',
        },
      },
      { say: 'The marks can feel like a lot of detail. You will meet them in every lesson from here. Now you know what each one is for.' },
    ],
    recap: [
      'The three short vowels are marks: fatḥa (a, above), kasra (i, below), ḍamma (u, above). Sukūn means no vowel.',
      'Shadda doubles a letter: أُمّ is umm. Tanwīn adds -n, as in شكرًا.',
      'ال means “the”; Arabic has no word for “a.”',
      'Before 14 sun letters the l of ال is not said (ash-shams); before moon letters it is (al-qamar).',
    ],
    words: [
      { term: 'فَتْحَة (fatḥa)', means: 'the short-a mark', say: 'FAT-ha' },
      { term: 'كَسْرَة (kasra)', means: 'the short-i mark', say: 'KAS-ra' },
      { term: 'ضَمَّة (ḍamma)', means: 'the short-u mark', say: 'DAM-ma' },
      { term: 'سُكُون (sukūn)', means: 'the no-vowel mark', say: 'soo-KOON' },
      { term: 'شَدَّة (shadda)', means: 'the doubling mark', say: 'SHAD-da' },
      { term: 'الشَّمْس (ash-shams)', means: 'the sun', say: 'ash-SHAMS' },
      { term: 'الْقَمَر (al-qamar)', means: 'the moon', say: 'al-QA-mar' },
      { term: 'الْكِتَاب (al-kitāb)', means: 'the book', say: 'al-ki-TAAB' },
      { term: 'الدَّرْس (ad-dars)', means: 'the lesson', say: 'ad-DARS' },
      { term: 'الرَّجُل (ar-rajul)', means: 'the man', say: 'ar-RA-jul' },
      { term: 'أُمّ (umm)', means: 'mother', say: 'OOMM' },
      { term: 'بَيْت (bayt)', means: 'house', say: 'BAYT' },
    ],
    homework: {
      deed: 'Sort the sun and moon letters with ten words',
      how: 'Pick ten Arabic nouns from your word list and write each with ال. For each, circle the first letter and mark it sun or moon. Then say all ten aloud, with ash-, an-, ad- or al- as it should be.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab102-3',
    title: 'Sentences with no “is”: أنا طالب, هذا بيت, هذه مدينة',
    minutes: 13,
    goals: [
      'Make a sentence with no word for “is”',
      'Choose هذا or هذه and a masculine or feminine form',
      'Tell “a big house” from “the house is big”',
    ],
    steps: [
      {
        say: 'Good news: in a present-tense sentence, Arabic uses no word for “am, is, are.” Just put two words side by side. أنا طالب: literally, “I student.”',
        board: {
          title: 'ARAB 102 · No “is”',
          lines: [
            'أَنَا طَالِب   anā ṭālib — I am a student (a man)',
            'أَنَا طَالِبَة   anā ṭāliba — I am a student (a woman)',
            'No “am, is, are,” and no “a”',
          ],
        },
      },
      { say: 'Say “I” and then say what you are. The sentence is finished. Also, no “a”: طالب is both “student” and “a student.”' },
      {
        say: 'Five little words you will use all the time. Note that “you” and “student” change for a man or a woman.',
        board: {
          title: 'I, you, he, she',
          lines: [
            'أَنَا   anā — I',
            'أَنْتَ   anta — you (to a man)',
            'أَنْتِ   anti — you (to a woman)',
            'هُوَ   huwa — he      هِيَ   hiya — she',
          ],
        },
      },
      { say: 'The sentence changes with who is speaking. A woman says أنا طالبة about herself. Choose the one that is you, and say it that way.' },
      { phrase: { text: 'أَنَا طَالِب', say: 'anā ṭālib · a-NAA TAA-lib', means: 'I am a student (a man)' } },
      { phrase: { text: 'أَنَا طَالِبَة', say: 'anā ṭāliba · a-NAA TAA-li-ba', means: 'I am a student (a woman)' } },
      { speak: { text: 'أَنَا طَالِب', say: 'anā ṭālib · a-NAA TAA-lib', means: 'I am a student' } },
      {
        say: 'Gender. Arabic nouns are masculine or feminine, and most feminine words end in ة, the tā’ marbūṭa. It is said “a” at the end of a word.',
        board: {
          title: 'Feminine: ة',
          lines: [
            'طَالِب → طَالِبَة   student (m / f)',
            'مُعَلِّم → مُعَلِّمَة   teacher (m / f)',
            'مَدِينَة   madīna — a city (feminine)',
            'ة is said “a”; it looks like ه with two dots',
          ],
        },
      },
      { say: 'It works for “he” and “she” too: هو طالب, he is a student; هي طالبة, she is a student. Same pattern, no “is.”' },
      { phrase: { text: 'هُوَ مُعَلِّم', say: 'huwa muʿallim · HOO-wa moo-AL-lim', means: 'He is a teacher' } },
      { phrase: { text: 'هِيَ مُعَلِّمَة', say: 'hiya muʿallima · HI-ya moo-AL-li-ma', means: 'She is a teacher' } },
      { speak: { text: 'هِيَ مُعَلِّمَة', say: 'hiya muʿallima · HI-ya moo-AL-li-ma', means: 'She is a teacher' } },
      {
        say: 'To point: هَذَا for masculine things, هَذِهِ for feminine ones. In both, the first long ā is not written as an alif. Learn each as one word.',
        board: {
          title: 'This is …',
          lines: [
            'هَذَا بَيْت   hādhā bayt — this is a house',
            'هَذِهِ مَدِينَة   hādhihi madīna — this is a city',
            'هَذَا زَعْفَرَان   hādhā zaʿfarān — this is saffron',
            'هَذِهِ قَهْوَة   hādhihi qahwa — this is coffee',
          ],
        },
      },
      { say: 'To ask what something is, say ما هذا؟ (mā hādhā?), “what is this?” The answer is the same pattern: هذا بيت.' },
      { phrase: { text: 'هَذَا بَيْت', say: 'hādhā bayt · HAA-dhaa BAYT', means: 'This is a house' } },
      { speak: { text: 'هَذِهِ مَدِينَة', say: 'hādhihi madīna · HAA-dhi-hi ma-DEE-na', means: 'This is a city' } },
      {
        say: 'Now adjectives. They come after the noun and match it. بَيْت كَبِير is a big house; مَدِينَة كَبِيرَة is a big city. Feminine ends in ة.',
        board: {
          title: 'Adjectives match',
          lines: [
            'كَبِير big      صَغِير small      جَمِيل beautiful',
            'جَدِيد new      قَدِيم old',
            'بَيْت كَبِير   a big house',
            'مَدِينَة كَبِيرَة   a big city',
          ],
        },
      },
      {
        say: 'The key difference. بيت كبير, with no ال, is “a big house.” Put ال on the first word only and it is a sentence: البيت كبير, “the house is big.”',
        board: {
          title: 'A phrase or a sentence',
          lines: [
            'بَيْت كَبِير   a big house   (a phrase)',
            'الْبَيْت كَبِير   the house is big   (a sentence)',
            'الْبَيْت الْكَبِير   the big house   (a phrase)',
            'هَذَا بَيْت كَبِير   this is a big house',
          ],
        },
      },
      { say: 'Hear the rule? “The house” plus “big” is a sentence. Put ال on the adjective too and it goes back to a phrase: the big house.' },
      {
        lab: {
          title: 'This is saffron, this is coffee',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim points at his wares, and you choose هذا or هذه and the right ending to describe them.',
          steps: [
            { do: 'He holds up a jar', see: 'Abu Karim says, “هَذَا زَعْفَرَان.” Saffron is masculine, so هَذَا. He says it is one of the most expensive spices, by weight, and laughs.' },
            {
              do: 'He lifts a tin of coffee',
              ask: 'قَهْوَة (coffee) ends in ة, so it is feminine. How do you begin “this is coffee”?',
              replies: ['هَذَا قَهْوَة', 'هَذِهِ قَهْوَة', 'هُوَ قَهْوَة'],
              right: 1,
              why: 'A feminine thing takes هَذِهِ: this (f.). Hādhihi qahwa. Hādhā is for masculine words like saffron.',
            },
            {
              do: 'He points to his old brass scale',
              ask: 'The scale, الميزان, is masculine. “The scale is old” is:',
              replies: ['الميزان قديمة', 'ميزان القديم', 'الميزان قديم'],
              right: 2,
              why: 'With a masculine noun the adjective takes no ة: الميزان قديم, the scale is old. No “is” is needed.',
            },
            {
              do: 'He taps a new tin of coffee',
              ask: 'القهوة is “the coffee,” and it is feminine. Which says “the coffee is new”?',
              replies: ['القهوة جديدة', 'القهوة جديد', 'القهوة الجديدة'],
              right: 0,
              why: 'Coffee is feminine, so the adjective ends in ة: جديدة. The third would be “the new coffee,” a phrase and not a sentence.',
            },
            { do: 'Point and say two sentences yourself', see: 'You say “هَذَا زَعْفَرَان” and “هَذِهِ قَهْوَة.” Abu Karim claps and pours you a tiny cup of coffee. “تَفَضَّلْ!” — here you are.' },
          ],
          record: 'Write three sentences about things near you using هذا or هذه.',
          after: 'Masculine and feminine will come naturally from hearing them. The ة is your clue for most feminine words.',
        },
      },
      {
        check: {
          ask: 'Which one means “The city is beautiful,” as a full sentence?',
          replies: ['مَدِينَة جَمِيلَة', 'الْمَدِينَة الْجَمِيلَة', 'هُوَ مَدِينَة جَمِيل', 'الْمَدِينَة جَمِيلَة'],
          right: 3,
          why: 'Definite noun plus indefinite adjective that agrees: المدينة جميلة. The first is “a beautiful city,” the second “the beautiful city.”',
        },
      },
      {
        check: {
          ask: 'Which sentence says “This is a big house”?',
          replies: ['هَذَا الْبَيْت كَبِير', 'هَذَا بَيْت كَبِير', 'هَذِهِ بَيْت كَبِيرَة', 'هَذَا بَيْت كَبِيرَة'],
          right: 1,
          why: 'Bayt is masculine, so هذا and no ending on كبير. The first says “this house is big,” and the others mix masculine and feminine.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “This is a city.”', accept: ['هذه مدينة', 'هذه مدينه', 'هَذِهِ مَدِينَة', 'hadhihi madina', 'hathihi madina', 'hadhihi madinah', 'hathihi madinah', 'hadhihi madeena', 'hathihi madeena', 'haadhihi madiina'], hint: 'hādhihi … (madīna is feminine)' } },
      { translate: { ask: 'Write in Arabic or romanization: “The house is big.”', accept: ['البيت كبير', 'الْبَيْت كَبِير', 'al-bayt kabir', 'al-bayt kabeer', 'al-bait kabir', 'al-bait kabeer', 'al-bayt kabiir'], hint: 'ال + bayt, then kabīr' } },
      {
        listen: {
          text: 'هِيَ مُعَلِّمَة',
          ask: 'What did you hear?',
          replies: ['She is a teacher', 'He is a teacher', 'I am a teacher'],
          right: 0,
          why: 'Hiya is “she,” and muʿallima is a woman teacher. A man would be huwa muʿallim.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a sentence about yourself with أنا, and two about things near you with هذا or هذه.',
          example: 'anā ṭālib. hādhā kitāb kabīr. hādhihi ghurfa ṣaghīra.',
        },
      },
      { say: 'You can now build real sentences. Next time: the people closest to you, with “my” and “your.” Good work today.' },
    ],
    recap: [
      'In the present, Arabic uses no “is”: أنا طالب means “I am a student,” and no “a” either.',
      'Feminine words usually end in ة; طالب → طالبة, معلم → معلمة.',
      'هذا is for masculine things, هذه for feminine ones.',
      'Adjectives follow and match: بيت كبير is a big house; البيت كبير is a full sentence, “the house is big.”',
    ],
    words: [
      { term: 'أَنَا (anā)', means: 'I', say: 'a-NAA' },
      { term: 'أَنْتَ / أَنْتِ (anta / anti)', means: 'you (to a man / to a woman)', say: 'AN-ta / AN-ti' },
      { term: 'هُوَ / هِيَ (huwa / hiya)', means: 'he / she', say: 'HOO-wa / HI-ya' },
      { term: 'هَذَا / هَذِهِ (hādhā / hādhihi)', means: 'this (m) / this (f)', say: 'HAA-dhaa / HAA-dhi-hi' },
      { term: 'طَالِب / طَالِبَة (ṭālib / ṭāliba)', means: 'student (m / f)', say: 'TAA-lib / TAA-li-ba' },
      { term: 'مُعَلِّم / مُعَلِّمَة (muʿallim / muʿallima)', means: 'teacher (m / f)', say: 'moo-AL-lim / moo-AL-li-ma' },
      { term: 'بَيْت (bayt)', means: 'house', say: 'BAYT' },
      { term: 'مَدِينَة (madīna)', means: 'city', say: 'ma-DEE-na' },
      { term: 'كَبِير (kabīr)', means: 'big', say: 'ka-BEER' },
      { term: 'صَغِير (ṣaghīr)', means: 'small', say: 'sa-GHEER' },
      { term: 'جَمِيل (jamīl)', means: 'beautiful, nice', say: 'ja-MEEL' },
      { term: 'جَدِيد (jadīd)', means: 'new', say: 'ja-DEED' },
      { term: 'قَدِيم (qadīm)', means: 'old', say: 'qa-DEEM' },
    ],
    homework: {
      deed: 'Write six Arabic sentences about things around you',
      how: 'Choose six things near you. Look up each word in an Arabic dictionary or app. Write a sentence for each, with هذا or هذه, like “هذا كتاب كبير,” and one with ال like “الكتاب جديد.” Read them aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab102-4',
    title: 'Family and “my”: أبي, أمي, أخي, أختي',
    minutes: 13,
    goals: [
      'Name your close family in Arabic',
      'Say “my” and “your,” to a man and to a woman',
      'Introduce your family with هذا and هذه',
    ],
    steps: [
      {
        say: 'Family comes first in Arabic conversation. The words are short and you will say them often. Let us start with four: father, mother, brother, sister.',
        board: {
          title: 'ARAB 102 · Family',
          lines: [
            'أَب   ab — father       أُمّ   umm — mother',
            'أَخ   akh — brother     أُخْت   ukht — sister',
            'اِبْن   ibn — son        بِنْت   bint — daughter',
          ],
        },
      },
      { phrase: { text: 'أَب', say: 'ab · AB', means: 'father' } },
      { phrase: { text: 'أُخْت', say: 'ukht · OOKHT', means: 'sister' } },
      { say: 'Now “my.” Add -ي to the end of a noun and it is “my.” The ending is a long ī, and the letter before it takes a kasra.' },
      {
        say: 'Father: أبي, abī. Brother: أخي, akhī. Mother: أمي, ummī, with the shadda on the م. Sister: أختي, ukhtī. Say them aloud.',
        board: {
          title: 'My family',
          lines: [
            'أَبِي   abī — my father      أُمِّي   ummī — my mother',
            'أَخِي   akhī — my brother    أُخْتِي   ukhtī — my sister',
            'اِبْنِي   ibnī — my son       بِنْتِي   bintī — my daughter',
          ],
        },
      },
      { say: 'You have met a father in this room: Abu Karim, the spice merchant. Abu means “father of,” so he is “father of Karim,” a title of respect.' },
      { phrase: { text: 'أَبِي وَأُمِّي', say: 'abī wa-ummī · a-BEE wa-OOM-mee', means: 'my father and my mother' } },
      { speak: { text: 'أَخِي وَأُخْتِي', say: 'akhī wa-ukhtī · a-KHEE wa-OOKH-tee', means: 'my brother and my sister' } },
      { say: 'Notice وَ, wa, which means “and.” It is one letter, written at the start of the next word, and it is said quickly: wa-ummī, “and my mother.”' },
      {
        say: 'Introduce them with هَذَا and هَذِهِ, for a man and a woman. “This is my father” is هَذَا أَبِي. “This is my mother” is هَذِهِ أُمِّي.',
        board: {
          title: 'This is my …',
          lines: [
            'هَذَا أَبِي   hādhā abī — this is my father',
            'هَذِهِ أُمِّي   hādhihi ummī — this is my mother',
            'مَنْ هَذَا؟   man hādhā? — who is this? (a man)',
            'مَنْ هَذِهِ؟   man hādhihi? — who is this? (a woman)',
          ],
        },
      },
      { phrase: { text: 'هَذَا أَخِي', say: 'hādhā akhī · HAA-dhaa a-KHEE', means: 'This is my brother' } },
      { phrase: { text: 'مَنْ هَذِهِ؟', say: 'man hādhihi? · MAN HAA-dhi-hi', means: 'Who is this? (a woman)' } },
      { speak: { text: 'هَذِهِ أُخْتِي', say: 'hādhihi ukhtī · HAA-dhi-hi OOKH-tee', means: 'This is my sister' } },
      { speak: { text: 'هَذِهِ أُمِّي', say: 'hādhihi ummī · HAA-dhi-hi OOM-mee', means: 'This is my mother' } },
      { say: 'In Arab culture, “my brother” (أخي) and “my sister” (أختي) are also warm things to call a close friend. Family words carry real affection.' },
      {
        say: 'Now “your.” Add -ك: -ka to a man, -ki to a woman, often with a short u before it: ummuka, ummuki. Father and brother are irregular.',
        board: {
          title: 'My and your',
          lines: [
            'my   ـي       أُمِّي   ummī',
            'your (to a man)   ـكَ       أُمُّكَ   ummuka',
            'your (to a woman)   ـكِ       أُمُّكِ   ummuki',
            'Irregular: أَبُوكَ abūka, أَخُوكَ akhūka (your father, brother)',
          ],
        },
      },
      {
        say: 'And the ة turns into a plain ت when an ending is added: مَدِينَة, a city, becomes مَدِينَتِي, my city; مُعَلِّمَة becomes مُعَلِّمَتِي, my teacher.',
        board: {
          title: 'ة becomes ت',
          lines: [
            'مَدِينَة → مَدِينَتِي   madīnatī — my city',
            'مُعَلِّمَة → مُعَلِّمَتِي   muʿallimatī — my teacher (f)',
            'بَيْت → بَيْتِي   baytī — my house',
            'كِتَاب → كِتَابِي   kitābī — my book',
          ],
        },
      },
      { say: 'Try it now with four people you know: say “this is my …” for each, with هذا for a man and هذه for a woman.' },
      { say: 'And remember the rule from lesson 3: with “my” on the noun it is already definite, so “my father is a teacher” is just أَبِي مُعَلِّم.' },
      {
        lab: {
          title: 'The family album with Yasmin',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has her family album open and wants you to name the people, and then tell her about yours.',
          steps: [
            { do: 'Look at the first photo', see: 'Yasmin points: “هَذَا أَبِي. هُوَ مُعَلِّم.” A man in glasses stands beside a blackboard covered in letters. Her father, a teacher.' },
            {
              do: 'Show Yasmin a photo of your mother',
              ask: 'Which sentence introduces your mother to Yasmin?',
              replies: ['هَذَا أُمِّي', 'هَذِهِ أَبِي', 'هَذِهِ أُمِّي'],
              right: 2,
              why: 'A woman needs هَذِهِ. And “my mother” is أُمِّي: hādhihi ummī. The others mix masculine and feminine.',
            },
            {
              do: 'She asks: مَنْ هَذِهِ؟ about a photo of your sister',
              ask: 'How do you answer?',
              replies: ['هَذَا أُخْتِي', 'هَذِهِ أُخْتِي', 'هَذِهِ أَخِي'],
              right: 1,
              why: 'Ukht is feminine, so هَذِهِ, and “my sister” is أُخْتِي. A brother is أَخِي, masculine.',
            },
            {
              do: 'Ask Yasmin about her mother',
              ask: 'You say “your mother” to a woman. Which ending?',
              replies: ['-ka: ummuka', '-ī: ummī', '-ki: ummuki'],
              right: 2,
              why: '“Your” is -ka to a man and -ki to a woman: ummuki. Written without marks, both are أمك, and the vowel tells you which.',
            },
            { do: 'Close the album', see: 'Yasmin says, “أُمِّي مُعَلِّمَة أَيْضًا!” — my mother is a teacher too! — and pats the cover. In her family, everyone teaches something.' },
          ],
          record: 'Write three sentences about your own family using هذا, هذه and أبي or أمي.',
          after: 'To describe your people to someone is the heart of a first conversation. You can do it now.',
        },
      },
      {
        check: {
          ask: 'You are talking to a man and ask about his sister. Which word do you use for “your sister”?',
          replies: ['أُخْتِي (ukhtī)', 'أُخْتُكَ (ukhtuka)', 'أُخْتُكِ (ukhtuki)', 'أَخُوكَ (akhūka)'],
          right: 1,
          why: 'To a man, “your” is -ka: ukhtuka. -ki is for a woman, -ī is “my,” and akhūka is “your brother.”',
        },
      },
      {
        check: {
          ask: 'مَدِينَة is “city.” What is “my city”?',
          replies: ['مَدِينَةِي', 'مَدِينَتِي', 'مَدِينِي', 'مَدِينَةُكَ'],
          right: 1,
          why: 'The ة becomes an open ت before an ending, so مدينتي, madīnatī. We never write ة before a suffix.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “my mother.”', accept: ['أمي', 'امي', 'أُمِّي', 'ummi', 'ummee', 'ummii'], hint: 'umm + ī' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is my sister.”', accept: ['هذه أختي', 'هذه اختي', 'هَذِهِ أُخْتِي', 'hadhihi ukhti', 'hathihi ukhti', 'hadhihi ukhtee', 'hathihi ukhtee', 'hadhihi okhti', 'hathihi okhti'], hint: 'hādhihi … (feminine)' } },
      {
        listen: {
          text: 'هَذَا أَخِي',
          ask: 'Who is being introduced?',
          replies: ['My sister', 'My brother', 'My mother'],
          right: 1,
          why: 'Akhī is “my brother.” Hādhā is the masculine “this,” a hint that it is a man.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four people in your family, and for each: the Arabic word, then the “my” form.',
          example: 'father: ab, abī. mother: umm, ummī. brother: akh, akhī. sister: ukht, ukhtī.',
        },
      },
      { say: 'That is ARAB 102. You can read joined script, mark the vowels, say “the,” make sentences and introduce your family. Well done.' },
    ],
    recap: [
      'Family: أب father, أم mother, أخ brother, أخت sister, ابن son, بنت daughter.',
      '-ي means “my”: أبي, أمي, أخي, أختي. -ك is “your”: -ka to a man, -ki to a woman.',
      'Father and brother are irregular for “your”: أبوك, أخوك.',
      'ة becomes ت before an ending: مدينة → مدينتي. Introduce people with هذا or هذه.',
    ],
    words: [
      { term: 'أَب (ab)', means: 'father', say: 'AB' },
      { term: 'أُمّ (umm)', means: 'mother', say: 'OOMM' },
      { term: 'أَخ (akh)', means: 'brother', say: 'AKH' },
      { term: 'أُخْت (ukht)', means: 'sister', say: 'OOKHT' },
      { term: 'اِبْن (ibn)', means: 'son', say: 'IBN' },
      { term: 'بِنْت (bint)', means: 'daughter', say: 'BINT' },
      { term: 'أَبِي (abī)', means: 'my father', say: 'a-BEE' },
      { term: 'أُمِّي (ummī)', means: 'my mother', say: 'OOM-mee' },
      { term: 'أَخِي (akhī)', means: 'my brother', say: 'a-KHEE' },
      { term: 'أُخْتِي (ukhtī)', means: 'my sister', say: 'OOKH-tee' },
      { term: 'وَ (wa)', means: 'and', say: 'wa' },
      { term: 'مَنْ (man)', means: 'who', say: 'MAN' },
    ],
    homework: {
      deed: 'Introduce your family in Arabic, in writing and aloud',
      how: 'Write five sentences about your real family: هذا أبي, هذه أمي, plus a job or an adjective. Then say them aloud to a friend, a classmate or a recording. Then show someone a family photo and introduce each person in Arabic.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab102-5',
    title: 'Sound it out: reading words you have never seen',
    minutes: 12,
    goals: [
      'Break an unfamiliar joined word into its pieces',
      'Read it right to left, using the dots and the six non-joiners',
      'Check your reading against a dictionary entry',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the tools. Now you use them on words you have never met, which is what the street will give you.',
        board: {
          title: 'ARAB 102 · Practice: reading new words',
          lines: [
            '1  Find where the word breaks into pieces',
            '2  Name the letters, right to left',
            '3  Check every dot',
            '4  Say it, then check it in a dictionary',
          ],
        },
      },
      { say: 'Step one is the breaks. Six letters never join forward: ا د ذ ر ز و. After one of them, the next letter begins a new piece.' },
      {
        say: 'Worked case: سيارة. Look for the six. There is an ا and an ر. Cut after each: سيا, then ر, then ة. Three pieces.',
        board: {
          title: 'Worked case: سيارة',
          lines: [
            'س ي ا ر ة',
            'ا breaks it, ر breaks it:   سيا | ر | ة',
            'ة stands alone after ر, still two dots, still said “a”',
            'سَيَّارَة   sayyāra — a car (shadda on the ي: yy)',
          ],
        },
      },
      { phrase: { text: 'سَيَّارَة', say: 'sayyāra · say-YAA-ra', means: 'a car' } },
      { say: 'Step two: name the letters from the right edge of the page, as your eye moves left. س، ي، ا، ر، ة. Sīn, yā’, alif, rā’, tā’ marbūṭa.' },
      {
        say: 'Step three is where reading goes wrong: the dots. A lot of letters share a body and differ only by dots. Look at each one carefully.',
        board: {
          title: 'Dots decide',
          lines: [
            'ج ح خ   dot below · none · dot above',
            'ف ق   one dot above · two dots above',
            'ر ز   د ذ   a dot above makes the second one',
            'ب ت ث ن ي   one tooth, five letters: count the dots',
          ],
        },
      },
      { say: 'Next: شارع. Three dots above the first letter makes ش. Then ا, which breaks the word. Then ر, which breaks it again. Then ع. Pieces: شا | ر | ع.' },
      { phrase: { text: 'شَارِع', say: 'shāriʿ · SHAA-riʿ', means: 'a street' } },
      { speak: { text: 'شَارِع', say: 'shāriʿ · SHAA-riʿ', means: 'a street' } },
      {
        check: {
          ask: 'Where does the word مفتاح (miftāḥ, a key) break into pieces?',
          replies: ['After م', 'After ا, giving مفتا | ح', 'After ف', 'It does not break'],
          right: 1,
          why: 'ا never joins forward, so the ح starts a new piece: مفتا | ح. The letters م ف ت all join to the next one.',
        },
      },
      { phrase: { text: 'مِفْتَاح', say: 'miftāḥ · mif-TAAH', means: 'a key' } },
      { say: 'One more, a short one: باب. ب, then ا, then ب again. Cut after alif: با | ب. The same letter, in two shapes: the start shape and the stand-alone one.' },
      { phrase: { text: 'بَاب', say: 'bāb · BAAB', means: 'a door' } },
      { speak: { text: 'بَاب', say: 'bāb · BAAB', means: 'a door' } },
      {
        say: 'People make the same four mistakes over and over. Know them and you will catch your own.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Reading left to right: start at the right edge',
            'Missing a break: look for ا د ذ ر ز و',
            'Reading ة as ه: ة has two dots, ه has none',
            'Tooth letters: count the dots, above and below',
          ],
        },
      },
      { say: 'Most errors come from rushing. Slow down for the breaks and the dots, and the sounds take care of themselves.' },
      {
        solve: {
          title: 'How many pieces?',
          prompt: 'The word نافذة (nāfidha, a window) has an ا and a ذ, which never join forward, and a ة at the end. How many separate pieces is it written in?',
          answer: 3,
          unit: 'pieces',
          hints: [
            'Cut the word after each letter that never joins forward.',
            'Cut after ا, then after ذ. Then count what is left.',
          ],
          solution: 'ن and ا join: نا. Then ف and ذ join: فذ. The ة comes after ذ, which never joins forward, so it stands alone: ة. نا | فذ | ة is three pieces.',
          after: 'Three pieces. Once you find the breaks, long words become short ones.',
        },
      },
      { say: 'Step four: check it. Say the word. Then type the Arabic into Wiktionary or a dictionary. If the meaning matches, you read it right.' },
      { say: 'If the entry shows a different word, go back to the dots and the breaks and find where your reading went wrong.' },
      {
        lab: {
          title: 'Breaking Yasmin’s words',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin writes new words on her practice sheets, and you find the pieces before she says them.',
          steps: [
            {
              do: 'Look at her first word: حديقة',
              ask: 'Where does حديقة break?',
              replies: ['It is one piece', 'Two pieces: حد | يقة', 'Five pieces, one per letter'],
              right: 1,
              why: 'د is one of the six that never join forward, so ي starts a new piece: حد | يقة. Yasmin says it: ḥadīqa, a garden.',
            },
            {
              do: 'She writes نافذة, a window',
              ask: 'Which two letters make the breaks?',
              replies: ['ا and ذ', 'ن and ف', 'ف and ة'],
              right: 0,
              why: 'Both ا and ذ never join forward: نا | فذ | ة. The ة is last and stands alone.',
            },
            {
              do: 'A student wrote ثافذة instead',
              ask: 'What went wrong in the copy?',
              replies: ['Nothing is different', 'ن became ث: three dots instead of one', 'The word lost a letter'],
              right: 1,
              why: 'ن has one dot above and ث has three. The dots are the whole difference, so a copy must count them.',
            },
            { do: 'Read it aloud, right to left', see: 'You say “nāfidha.” Yasmin nods, takes her reed pen and writes the word again, dots last, the way calligraphers do: the body of the word first, then every dot.' },
          ],
          record: 'Pick one word from the lab and write its pieces, with a slash at each break.',
          after: 'You broke words you had never seen. That is the whole skill: breaks, dots, then sound.',
        },
      },
      {
        check: {
          ask: 'You read the end of a word as ه, but the dictionary says it should be ة. What did you miss?',
          replies: ['The two dots above it', 'The break before it', 'The vowel mark', 'The direction of reading'],
          right: 0,
          why: 'ة is a ه with two dots over it. Without the dots it is a different letter, so always check the end of a word.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “school.”', accept: ['مَدْرَسَة', 'مدرسة', 'مدرسه', 'madrasa', 'madrasah', 'madrassa'], hint: 'mad… (three pieces: مد | ر | سة)' } },
      { translate: { ask: 'Write in Arabic or romanization: “a car.”', accept: ['سَيَّارَة', 'سيارة', 'سياره', 'sayyara', 'sayyarah', 'sayyaara', 'sayara', 'sayarah'], hint: 'say… (starts with س)' } },
      { speak: { text: 'مَدْرَسَة', say: 'madrasa · mad-RA-sa', means: 'a school' } },
      {
        listen: {
          text: 'حَدِيقَة',
          ask: 'Which word did you hear?',
          replies: ['A garden', 'A street', 'A key'],
          right: 0,
          why: 'Ḥadīqa is a garden. Shāriʿ is a street and miftāḥ is a key. The ḥ is the soft breathy h from ARAB 101.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four steps of reading a new word, and the mistake you are most likely to make.',
          example: 'Breaks, letters, dots, check. I might read ة as ه.',
        },
      },
      { say: 'Good work. You now have a method for any word on any sign. The homework is real signs: you will read ten words that were not made for a classroom.' },
    ],
    recap: [
      'First find the breaks: after ا د ذ ر ز و the next letter starts a new piece.',
      'Read right to left and count every dot: ج ح خ, ف ق and ب ت ث ن ي differ only by dots.',
      'ة has two dots over a ه; do not read it as ه.',
      'Check your reading: cover the English, say it, then look the word up.',
    ],
    words: [
      { term: 'مَدْرَسَة (madrasa)', means: 'school', say: 'mad-RA-sa' },
      { term: 'سَيَّارَة (sayyāra)', means: 'car', say: 'say-YAA-ra' },
      { term: 'شَارِع (shāriʿ)', means: 'street', say: 'SHAA-riʿ' },
      { term: 'بَاب (bāb)', means: 'door', say: 'BAAB' },
      { term: 'مِفْتَاح (miftāḥ)', means: 'key', say: 'mif-TAAH' },
      { term: 'نَافِذَة (nāfidha)', means: 'window', say: 'NAA-fi-dha' },
      { term: 'حَدِيقَة (ḥadīqa)', means: 'garden', say: 'ha-DEE-qa' },
      { term: 'قَلَم (qalam)', means: 'pen', say: 'QA-lam' },
    ],
    homework: {
      deed: 'Find and read ten real Arabic words, and check each one',
      how: '1. Find ten Arabic words in real life: food packages, a shop sign or menu, or search the web for images of Arabic shop signs. 2. Copy each onto paper, with a slash at every break. 3. Read each aloud, right to left, counting the dots. 4. Look up each word in Wiktionary or a dictionary app and note the meaning. 5. Mark the words you got wrong and why.',
      link: 'https://en.wiktionary.org/wiki/Wiktionary:Main_Page',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab102-6',
    title: 'Marks and “the” under pressure: sun and moon sorting',
    minutes: 12,
    goals: [
      'Add the right marks to a new word and read it back',
      'Sort new words into sun-letter and moon-letter words',
      'Say ال correctly: al- or a doubled sound',
    ],
    steps: [
      {
        say: 'Today you practice two habits until they are automatic: reading the marks, and saying “the.” Both come up in nearly every sentence you read.',
        board: {
          title: 'ARAB 102 · Marks and “the”',
          lines: [
            'Marks: a, i, u, no vowel, double',
            'ال: “the”: a sound that changes with the next letter',
            'Sun letters: the l melts into the letter',
            'Moon letters: the l is said: al-',
          ],
        },
      },
      { say: 'Quick refresh of the sort. There are fourteen sun letters and fourteen moon letters. You do not need to memorize a list, but you do need to sort fast.' },
      {
        say: 'Here are the sun letters. Say them with your tongue near your teeth: those are the ones that swallow the l. Everything else is a moon letter.',
        board: {
          title: 'The fourteen sun letters',
          lines: [
            'ت ث د ذ ر ز س',
            'ش ص ض ط ظ ل ن',
            'Tongue-tip and teeth sounds',
            'All the other letters are moon letters',
          ],
        },
      },
      {
        say: 'Worked case: الشَّارِع, the street. ش is a sun letter. So you do not say al-shāriʿ. You say ash-shāriʿ, and the shadda on the ش shows the doubling.',
        board: {
          title: 'Worked case: الشَّارِع',
          lines: [
            'الشَّارِع   ash-shāriʿ — the street',
            'ش is a sun letter: the l becomes sh. Shadda shows it.',
            'الْبَاب   al-bāb — the door',
            'ب is a moon letter: the l is said. Sukūn on the ل.',
          ],
        },
      },
      { phrase: { text: 'الشَّارِع', say: 'ash-shāriʿ · ash-SHAA-riʿ', means: 'the street' } },
      { phrase: { text: 'الْبَاب', say: 'al-bāb · al-BAAB', means: 'the door' } },
      { say: 'Your turn to sort. السَّيَّارَة, the car. The first letter after ال is س. Sun or moon?' },
      {
        check: {
          ask: 'How do you say السَّيَّارَة (the car)?',
          replies: ['al-sayyāra', 'as-sayyāra', 'la-sayyāra', 'sa-sayyāra'],
          right: 1,
          why: 'س is a sun letter, so the l turns into s: as-sayyāra. The shadda on the س shows that the s is doubled.',
        },
      },
      { phrase: { text: 'السَّيَّارَة', say: 'as-sayyāra · as-say-YAA-ra', means: 'the car' } },
      { speak: { text: 'السَّيَّارَة', say: 'as-sayyāra · as-say-YAA-ra', means: 'the car' } },
      { say: 'Why? The l and a sun letter are made in nearly the same place in the mouth, so speakers fold one into the other. That is all it is.' },
      { say: 'Next, النَّافِذَة, the window. ن is a sun letter. So: an-nāfidha. Then الْمِفْتَاح, the key: م is a moon letter, so al-miftāḥ.' },
      { speak: { text: 'النَّافِذَة', say: 'an-nāfidha · an-NAA-fi-dha', means: 'the window' } },
      { speak: { text: 'الْمِفْتَاح', say: 'al-miftāḥ · al-mif-TAAH', means: 'the key' } },
      {
        say: 'Now the writing side. In fully marked text, a sun word has a shadda on its first letter and no sukūn on ل. A moon word has a sukūn on ل and no shadda.',
        board: {
          title: 'How the marks tell you',
          lines: [
            'Sun:   اَلشَّارِع   shadda on ش, none on ل',
            'Moon:  اَلْبَاب   sukūn on ل, no shadda on ب',
            'Both: ال is written attached to the word',
            'Plain print has neither mark: you must sort it yourself',
          ],
        },
      },
      { say: 'Three mistakes to watch for. Putting a shadda on a moon word. Saying the l before a sun letter. And writing ال as a separate word with a space.' },
      {
        say: 'One more habit with وَ, “and.” In وَالْبَاب, “and the door,” you do not say the alif of ال. You say wa-l-bāb, run together.',
        board: {
          title: 'And the door',
          lines: [
            'وَالْبَاب   wa-l-bāb — and the door',
            'وَالنَّافِذَة   wa-n-nāfidha — and the window',
            'The alif of ال is silent after وَ',
          ],
        },
      },
      { phrase: { text: 'وَالنَّافِذَة', say: 'wa-n-nāfidha · wa-n-NAA-fi-dha', means: 'and the window' } },
      {
        lab: {
          title: 'Sun and moon jars at the stall',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim has labeled his jars with ال, and he wants to hear each one said right before he sells it.',
          steps: [
            {
              do: 'Pick up the saffron: الزَّعْفَرَان',
              ask: 'How do you say “the saffron”?',
              replies: ['al-zaʿfarān', 'az-zaʿfarān', 'la-zaʿfarān'],
              right: 1,
              why: 'ز is a sun letter, so az-zaʿfarān, with the z doubled. Abu Karim repeats it slowly and smiles.',
            },
            {
              do: 'Pick up the coffee: الْقَهْوَة',
              ask: 'How do you say “the coffee”?',
              replies: ['aq-qahwa', 'al-qahwa', 'a-qahwa'],
              right: 1,
              why: 'ق is a moon letter, so the l is said: al-qahwa. Notice the sukūn on the ل in the marked word.',
            },
            {
              do: 'Pick up the tea: الشَّاي',
              ask: 'ش is a sun letter. How do you say “the tea”?',
              replies: ['al-shāy', 'ash-shāy', 'ala-shāy'],
              right: 1,
              why: 'Sun letter, so ash-shāy. The shadda on the ش is your clue in marked text.',
            },
            { do: 'Put each jar in its basket', see: 'Abu Karim has two baskets, one marked شمس (sun) and one marked قمر (moon). The saffron and the tea go in the sun basket, the coffee in the moon one. He nods and hands you a date.' },
          ],
          record: 'Write the street, the door and the window with ال, and say which are sun and which moon.',
          after: 'Sun or moon, you decide it in a second now. Keep saying the words aloud: that is what makes it automatic.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide how to say ال before a new word?',
          look: ['sun', 'moon', 'first letter', 'shadda', 'l'],
          model: 'Look at the letter right after ال. If it is a sun letter, the l is not said and that letter is doubled, with a shadda. If it is a moon letter, you say al-.',
        },
      },
      {
        check: {
          ask: 'Which of these is a moon word, where the l is said?',
          replies: ['الطَّاوِلَة (the table)', 'الْغُرْفَة (the room)', 'النَّافِذَة (the window)', 'الدَّرْس (the lesson)'],
          right: 1,
          why: 'غ is a moon letter: al-ghurfa. ط ن and د are sun letters: aṭ-ṭāwila, an-nāfidha, ad-dars.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “the door.”', accept: ['الْبَاب', 'الباب', 'al-bab', 'al bab', 'albab', 'al-baab', 'albaab'], hint: 'al- + bāb' } },
      { translate: { ask: 'Write in Arabic or romanization: “the street.”', accept: ['الشَّارِع', 'الشارع', 'ash-shari', 'ash-shaari', 'ashshari', 'ash shari', 'ashshaari', 'ash-shariʿ', 'ashshariʿ', 'ash-shari3', 'ash-shaari3', 'ashshari3'], hint: 'ال + shāriʿ; the l melts into sh' } },
      {
        listen: {
          text: 'السَّيَّارَة',
          ask: 'What did you hear?',
          replies: ['The car', 'The key', 'The garden'],
          right: 0,
          why: 'As-sayyāra: the car. You heard a doubled s, the sign of a sun letter.',
        },
      },
      { pause: PAUSE },
      { say: 'One test you can run any time: say the word with al- first. If it feels like a stumble, the letter is probably a sun letter.' },
      { say: 'Well done. Do not memorize the fourteen letters like a poem. Say a hundred words aloud with ال, and your mouth will learn them for you.' },
    ],
    recap: [
      'Fourteen sun letters swallow the l: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. The others are moon letters.',
      'Sun word: the l is not said and the first letter is doubled (ash-shāriʿ). Moon word: al- is said (al-bāb).',
      'In marked text a sun word has a shadda on the first letter; a moon word has a sukūn on the ل.',
      'After وَ the alif of ال is silent: wa-l-bāb, wa-n-nāfidha.',
    ],
    words: [
      { term: 'الشَّارِع (ash-shāriʿ)', means: 'the street', say: 'ash-SHAA-riʿ' },
      { term: 'الْبَاب (al-bāb)', means: 'the door', say: 'al-BAAB' },
      { term: 'السَّيَّارَة (as-sayyāra)', means: 'the car', say: 'as-say-YAA-ra' },
      { term: 'النَّافِذَة (an-nāfidha)', means: 'the window', say: 'an-NAA-fi-dha' },
      { term: 'الْمِفْتَاح (al-miftāḥ)', means: 'the key', say: 'al-mif-TAAH' },
      { term: 'الْحَدِيقَة (al-ḥadīqa)', means: 'the garden', say: 'al-ha-DEE-qa' },
      { term: 'الْمَدْرَسَة (al-madrasa)', means: 'the school', say: 'al-mad-RA-sa' },
      { term: 'الطَّاوِلَة (aṭ-ṭāwila)', means: 'the table', say: 'aṭ-TAA-wi-la' },
      { term: 'الْغُرْفَة (al-ghurfa)', means: 'the room', say: 'al-GHOOR-fa' },
      { term: 'الزَّعْفَرَان (az-zaʿfarān)', means: 'the saffron', say: 'az-zaʿ-fa-RAAN' },
    ],
    homework: {
      deed: 'Sort and say twenty Arabic words with “the,” sun or moon',
      how: '1. Write twenty Arabic words you know or have looked up, with ال in front of each, in two columns: sun and moon. 2. Circle the first letter after ال in each and check it against the sun-letter list. 3. Add the marks to five of them: a shadda for sun words, a sukūn on the ل for moon words. 4. Record yourself saying all twenty and listen back. 5. Keep the page.',
      link: 'https://en.wikipedia.org/wiki/Sun_and_moon_letters',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab102-7',
    title: 'Sentences on your own: agreeing, defining, checking',
    minutes: 12,
    goals: [
      'Build a sentence about a room or a house from your own words',
      'Make the adjective agree with a masculine or feminine noun',
      'Check a sentence with a short list before you trust it',
    ],
    steps: [
      {
        say: 'In lesson 3 you copied patterns. Today you build them yourself, with new nouns, and learn how to check a sentence before you say it.',
        board: {
          title: 'ARAB 102 · Building sentences',
          lines: [
            '1  Pick the noun. Masculine or feminine?',
            '2  Definite (ال)? Then it is a full sentence',
            '3  Add the adjective: it agrees, no “is”',
            '4  Check: gender, ال, ة',
          ],
        },
      },
      { say: 'New nouns for a home: غُرْفَة, a room. مَطْبَخ, a kitchen. طَاوِلَة, a table. كُرْسِيّ, a chair. Which are feminine? The ones ending in ة.' },
      { say: 'You know the pattern. What is new today is the checking, so that you can trust what you write before anyone reads it.' },
      { phrase: { text: 'غُرْفَة', say: 'ghurfa · GHOOR-fa', means: 'a room (feminine)' } },
      { phrase: { text: 'مَطْبَخ', say: 'maṭbakh · MAT-bakh', means: 'a kitchen (masculine)' } },
      {
        say: 'Worked case: “the room is big.” Room is feminine, and definite, so ال. The adjective takes ة to match: الْغُرْفَة كَبِيرَة.',
        board: {
          title: 'Worked case: the room is big',
          lines: [
            'غُرْفَة is feminine   →   كَبِيرَة',
            'ال on the noun   →   a sentence',
            'الْغُرْفَة كَبِيرَة   al-ghurfa kabīra',
            'No “is.” No “a.” Two words.',
          ],
        },
      },
      { phrase: { text: 'الْغُرْفَة كَبِيرَة', say: 'al-ghurfa kabīra · al-GHOOR-fa ka-BEE-ra', means: 'The room is big' } },
      { say: 'Same pattern, masculine noun, no ة. “The kitchen is clean” is الْمَطْبَخ نَظِيف. نَظِيف, naẓīf, is “clean.”' },
      { speak: { text: 'الْمَطْبَخ نَظِيف', say: 'al-maṭbakh naẓīf · al-MAT-bakh na-ZEEF', means: 'The kitchen is clean' } },
      {
        say: 'A few feminine words do not end in ة. The sun, الشَّمْس, is one, so it takes ة on its adjective: الشَّمْس جَمِيلَة. A dictionary marks them.',
        board: {
          title: 'Feminine with no ة',
          lines: [
            'الشَّمْس جَمِيلَة   ash-shams jamīla',
            'the sun is beautiful (shams is feminine)',
            'Rare. Check a dictionary: it marks m or f',
          ],
        },
      },
      {
        check: {
          ask: 'طَاوِلَة (table) is feminine. Which says “the table is old”?',
          replies: ['الطَّاوِلَة قَدِيم', 'الطَّاوِلَة قَدِيمَة', 'طَاوِلَة الْقَدِيمَة', 'الطَّاوِلَة هُوَ قَدِيم'],
          right: 1,
          why: 'Feminine noun with ال, so the adjective takes ة: الطاولة قديمة. The third puts ال on the adjective instead of the noun, and the fourth adds a “he is” that is not needed.',
        },
      },
      { say: 'Now “this chair is new” and “this is a new chair.” They differ only by ال, and you already know why. Compare them on the board.' },
      {
        say: 'هَذَا كُرْسِيّ جَدِيد is “this is a new chair.” With ال, هَذَا الْكُرْسِيّ جَدِيد, it is “this chair is new.”',
        board: {
          title: 'This is … / This … is …',
          lines: [
            'هَذَا كُرْسِيّ جَدِيد   this is a new chair',
            'هَذَا الْكُرْسِيّ جَدِيد   this chair is new',
            'هَذِهِ غُرْفَة وَاسِعَة   this is a wide room',
            'هَذِهِ الْغُرْفَة وَاسِعَة   this room is wide',
          ],
        },
      },
      { say: 'The adjective you need next is وَاسِع, wāsiʿ: wide, roomy. A feminine room takes the ة: غُرْفَة وَاسِعَة, a roomy room.' },
      { say: 'Say each finished sentence aloud once. If it sounds like the patterns you have heard, it is probably right.' },
      { phrase: { text: 'هَذَا كُرْسِيّ جَدِيد', say: 'hādhā kursī jadīd · HAA-dhaa KUR-see ja-DEED', means: 'This is a new chair' } },
      { speak: { text: 'هَذِهِ غُرْفَة وَاسِعَة', say: 'hādhihi ghurfa wāsiʿa · HAA-dhi-hi GHOOR-fa WAA-si-ʿa', means: 'This is a wide room' } },
      { speak: { text: 'الْكُرْسِيّ جَدِيد', say: 'al-kursī jadīd · al-KUR-see ja-DEED', means: 'The chair is new' } },
      {
        check: {
          ask: 'Which one means “This chair is new,” as a sentence?',
          replies: ['كُرْسِيّ جَدِيد', 'هَذَا الْكُرْسِيّ جَدِيد', 'هَذَا الْكُرْسِيّ الْجَدِيد', 'هَذِهِ الْكُرْسِيّ جَدِيد'],
          right: 1,
          why: 'هذا + the chair + new is a sentence. The first is “a new chair,” the third “this new chair,” and the fourth mixes هذه with a masculine noun.',
        },
      },
      {
        say: 'Three mistakes. Adding هُوَ or هِيَ as an “is” (leave it out). A masculine adjective on a feminine noun. And ال on both words, which makes a phrase.',
        board: {
          title: 'Check list before you say it',
          lines: [
            'Gender: noun f → adjective ends in ة',
            'ال only on the noun for “the … is …”',
            'No هُوَ / هِيَ as “is”',
            'Marks on ة: say the final a',
          ],
        },
      },
      {
        lab: {
          title: 'Fixing Yasmin’s sentence cards',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has written practice sentence cards for her little cousins, and she has hidden some mistakes in them.',
          steps: [
            {
              do: 'Read card 1: الْغُرْفَة كَبِير',
              ask: 'What is wrong with it?',
              replies: ['Nothing', 'Room is feminine, so it needs كَبِيرَة', 'It needs هُوَ'],
              right: 1,
              why: 'غرفة is feminine, so the adjective takes ة: الغرفة كبيرة. Yasmin corrects it in red.',
            },
            {
              do: 'Read card 2: الْمَطْبَخ هُوَ نَظِيف',
              ask: 'What is the problem?',
              replies: ['It should be feminine', 'The extra هُوَ: leave it out', 'The ال is missing'],
              right: 1,
              why: 'No “is” word is needed: الْمَطْبَخ نَظِيف. A learner’s extra هو is the commonest slip of all.',
            },
            {
              do: 'Read card 3: الْكُرْسِيّ الْجَدِيد',
              ask: 'It is meant to mean “the chair is new.” What is wrong?',
              replies: ['It is already a sentence', 'It is a phrase: “the new chair.” Drop the second ال', 'The adjective is feminine'],
              right: 1,
              why: 'ال on both words gives “the new chair,” a phrase. For a sentence, use الكرسي جديد.',
            },
            { do: 'Write one new card yourself', see: 'You write الطَّاوِلَة قَدِيمَة. Yasmin checks gender, ال and ة, and finds nothing to fix. She sticks it on the wall with the others.' },
          ],
          record: 'Write two sentences about rooms, then check each one against the list.',
          after: 'Checking takes ten seconds and it catches almost everything. Make it a habit.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The room is big.”', accept: ['الْغُرْفَة كَبِيرَة', 'الغرفة كبيرة', 'الغرفه كبيره', 'al-ghurfa kabira', 'al-ghurfah kabirah', 'al ghurfa kabira', 'al-ghurfa kabeera', 'al-ghurfah kabeerah'], hint: 'ال + ghurfa, then kabīra' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is a new chair.”', accept: ['هَذَا كُرْسِيّ جَدِيد', 'هذا كرسي جديد', 'هذا كرسى جديد', 'hadha kursi jadid', 'hatha kursi jadid', 'hadha kursee jadeed', 'hatha kursee jadeed'], hint: 'hādhā … (masculine)' } },
      {
        listen: {
          text: 'الْمَطْبَخ نَظِيف',
          ask: 'What did you hear?',
          replies: ['The kitchen is clean', 'The kitchen is big', 'The room is clean'],
          right: 0,
          why: 'Al-maṭbakh naẓīf: the kitchen is clean. Maṭbakh is the kitchen, and naẓīf means clean.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three sentences about your own home with “the … is …”, and mark each noun m or f.',
          example: 'al-maṭbakh naẓīf (m). al-ghurfa kabīra (f). al-bāb qadīm (m).',
        },
      },
      { say: 'Good. Next, back to the people: family words with a few more relatives, and the endings “my” and “your” until they are second nature.' },
    ],
    recap: [
      'Pick the noun’s gender first: ة usually means feminine, and a dictionary marks the odd ones such as شمس.',
      'ال on the noun makes a sentence: الغرفة كبيرة. ال on both words makes a phrase.',
      'Do not add هو or هي as “is.”',
      'Check before you speak: gender, ال, ة, no extra “is.”',
    ],
    words: [
      { term: 'غُرْفَة (ghurfa)', means: 'room', say: 'GHOOR-fa' },
      { term: 'مَطْبَخ (maṭbakh)', means: 'kitchen', say: 'MAT-bakh' },
      { term: 'طَاوِلَة (ṭāwila)', means: 'table', say: 'TAA-wi-la' },
      { term: 'كُرْسِيّ (kursī)', means: 'chair', say: 'KUR-see' },
      { term: 'نَظِيف (naẓīf)', means: 'clean', say: 'na-ZEEF' },
      { term: 'وَاسِع (wāsiʿ)', means: 'wide, roomy', say: 'WAA-siʿ' },
      { term: 'شَمْس (shams)', means: 'sun (a feminine word)', say: 'SHAMS' },
      { term: 'جَدِيد / قَدِيم (jadīd / qadīm)', means: 'new / old', say: 'ja-DEED / qa-DEEM' },
    ],
    homework: {
      deed: 'Describe your home in eight Arabic sentences and check them',
      how: '1. Draw a rough sketch of your home or one room, and label ten things in Arabic, looking each word up. 2. Write eight sentences: four with “the … is …” and four with هذا or هذه. 3. For each noun, write m or f in the margin. 4. Check every sentence against the list: gender, ال, ة, no extra “is.” 5. Read all eight aloud. Keep the sketch and the page.',
      link: 'https://en.wiktionary.org/wiki/Wiktionary:Main_Page',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab102-8',
    title: 'More family: my, your, and who is who',
    minutes: 13,
    goals: [
      'Name grandparents, aunts and uncles, with “my” and “your”',
      'Turn ة into ت and keep the shadda when you add an ending',
      'Introduce a family and say one thing about each person',
    ],
    steps: [
      {
        say: 'You can already say “my father.” Families are bigger, so we add grandparents, aunts and uncles, and practice the endings until they are automatic.',
        board: {
          title: 'ARAB 102 · A bigger family',
          lines: [
            'جَدّ   jadd — grandfather      جَدَّة   jadda — grandmother',
            'عَمّ   ʿamm — dad’s brother    عَمَّة   ʿamma — dad’s sister',
            'خَال   khāl — mom’s brother    خَالَة   khāla — mom’s sister',
          ],
        },
      },
      { say: 'Arabic is exact about aunts and uncles. Your father’s side and your mother’s side have different words, so you always say which one you mean.' },
      { say: 'Say the words with the family in mind. Jadd and jadda have a shadda: the d is held, like the m in umm. Hold it and the words sound right.' },
      { phrase: { text: 'جَدّ', say: 'jadd · JADD', means: 'grandfather' } },
      { phrase: { text: 'خَالَة', say: 'khāla · KHAA-la', means: 'mother’s sister (maternal aunt)' } },
      {
        say: 'Now “my.” Add -ī. Jadd keeps its shadda: جَدِّي, jaddī. The feminine ones turn ة into ت: جَدَّتِي, jaddatī, and خَالَتِي, khālatī.',
        board: {
          title: 'My grandparents, aunts, uncles',
          lines: [
            'جَدِّي   jaddī — my grandfather',
            'جَدَّتِي   jaddatī — my grandmother (ة → ت)',
            'عَمِّي   ʿammī — my uncle      عَمَّتِي   ʿammatī — my aunt',
            'خَالِي   khālī — my uncle      خَالَتِي   khālatī — my aunt',
          ],
        },
      },
      { say: 'Say the feminine ones slowly, and hear the ت: jaddatī, khālatī. It is the same ة, now with an ending after it, so it is no longer silent.' },
      { phrase: { text: 'جَدَّتِي', say: 'jaddatī · jad-da-TEE', means: 'my grandmother' } },
      { speak: { text: 'جَدِّي', say: 'jaddī · jad-DEE', means: 'my grandfather' } },
      { speak: { text: 'عَمَّتِي', say: 'ʿammatī · ʿam-ma-TEE', means: 'my father’s sister' } },
      {
        check: {
          ask: 'Which is “my mother’s sister”?',
          replies: ['عَمَّتِي', 'خَالِي', 'خَالَتِي', 'جَدَّتِي'],
          right: 2,
          why: 'Khāla is mother’s sister, and with “my” the ة turns into ت: khālatī. ʿammatī is father’s sister, and khālī is mother’s brother.',
        },
      },
      {
        say: 'Now “your.” A man is addressed with -ka, a woman with -ki. Notice the short u before the ending: جَدُّكَ, jadduka. جَدَّتُكِ, jaddatuki.',
        board: {
          title: 'Your family',
          lines: [
            'جَدُّكَ   jadduka — your grandfather (to a man)',
            'جَدَّتُكِ   jaddatuki — your grandmother (to a woman)',
            'أَبُوكَ   abūka — your father (to a man)',
            'أَخُوكِ   akhūki — your brother (to a woman)',
          ],
        },
      },
      { say: 'Remember the two irregular ones: father and brother turn into أَبُو and أَخُو before “your.” Everything else just adds -ka or -ki.' },
      { phrase: { text: 'جَدُّكَ', say: 'jadduka · JAD-du-ka', means: 'your grandfather (to a man)' } },
      { say: 'In many families the names of aunts and uncles are used as everyday titles, so these words are worth knowing well before you travel.' },
      { say: 'Putting it to work. Say who they are and one thing about each: أَبِي مُعَلِّم, my father is a teacher. أُمِّي طَالِبَة, my mother is a student.' },
      { speak: { text: 'أَبِي مُعَلِّم', say: 'abī muʿallim · a-BEE moo-AL-lim', means: 'My father is a teacher' } },
      { say: 'Notice there is no ال. A noun with “my” on it is already definite, so “my father is a teacher” needs no “the” and no “is.”' },
      {
        say: 'Three mistakes to check. Using ة before an ending instead of ت. Dropping the shadda from جَدّ. And mixing هذا and هذه with the person’s gender.',
        board: {
          title: 'Check list: family sentences',
          lines: [
            'ة before an ending becomes ت: جَدَّتِي',
            'Keep the shadda: جَدِّي, عَمِّي, أُمِّي',
            'Man → هذا, woman → هذه',
            'No ال with “my”: not الأبي',
          ],
        },
      },
      {
        lab: {
          title: 'Abu Karim’s family photo',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim keeps a small family photo by his scales, and he will tell you who is in it if you ask the right way.',
          steps: [
            { do: 'Ask about the old man', see: 'You say “مَنْ هَذَا؟” (“Who is this?”). Abu Karim beams: “هَذَا جَدِّي.” An old man in a white cap stands by a camel in the photograph.' },
            {
              do: 'Ask about the old woman beside him',
              ask: 'Abu Karim says “هَذِهِ جَدَّتِي.” What does he mean?',
              replies: ['This is my grandfather', 'This is my grandmother', 'This is my sister'],
              right: 1,
              why: 'Jadda is grandmother, and with “my” the ة becomes ت: jaddatī. And هَذِهِ shows it is a woman.',
            },
            {
              do: 'Ask who the young man is',
              ask: 'He says “هَذَا اِبْنِي كَرِيم.” Which word means “my son”?',
              replies: ['اِبْنِي', 'اِبْنَتِي', 'أَبِي'],
              right: 0,
              why: 'Ibn is son and ibnī is my son. That is why people call him Abu Karim: the father of Karim, his son.',
            },
            {
              do: 'Say to Abu Karim: “your father”',
              ask: 'You are speaking to a man. Which is “your father”?',
              replies: ['أَبِي', 'أَبُوكَ', 'أَبُوكِ'],
              right: 1,
              why: 'Abūka is “your father” to a man. Abūki is to a woman, and abī is “my father.”',
            },
            { do: 'Thank him for the tour', see: 'You say “شُكْرًا.” He answers “عَفْوًا” (“you’re welcome”) and wraps a tiny paper cone of cardamom for you, “for the family.” The whole stall seems to smile.' },
          ],
          record: 'Write four relatives of your own with the “my” form, marking where ة became ت.',
          after: 'Now you can introduce a whole family, and be exact about whose aunt is whose. People notice.',
        },
      },
      {
        check: {
          ask: 'You are talking to a woman. How do you say “your grandfather”?',
          replies: ['جَدِّي', 'جَدُّكَ', 'جَدُّكِ', 'جَدَّتُكِ'],
          right: 2,
          why: 'To a woman “your” is -ki: jadduki. Jadduka is to a man, jaddī is “my grandfather,” and jaddatuki is “your grandmother.”',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “my grandmother.”', accept: ['جَدَّتِي', 'جدتي', 'jaddati', 'jaddatee', 'jadati', 'jadatee'], hint: 'jadda with ة turned into ت, plus ī' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is my brother.”', accept: ['هَذَا أَخِي', 'هذا اخي', 'هذا أخي', 'hadha akhi', 'hatha akhi', 'hadha akhee', 'hatha akhee'], hint: 'hādhā … (masculine)' } },
      {
        listen: {
          text: 'هَذِهِ خَالَتِي',
          ask: 'Who is being introduced?',
          replies: ['My mother’s sister', 'My father’s sister', 'My grandmother'],
          right: 0,
          why: 'Khālatī is “my mother’s sister.” ʿAmmatī would be father’s sister and jaddatī a grandmother.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Draw a quick family tree of your own. Write each person’s Arabic word with “my.”',
          example: 'abī, ummī, jaddī, jaddatī, ʿammī, khālatī.',
        },
      },
      { say: 'That is the end of Unit 2. You can read new words, sort sun and moon, build sentences and name a whole family. Next unit: using it in real tasks.' },
    ],
    recap: [
      'Grandparents, aunts and uncles: جد, جدة; عم, عمة (father’s side); خال, خالة (mother’s side).',
      'ي means “my”: جدّي, جدّتي: keep the shadda, and turn ة into ت.',
      '“Your” is -ka to a man and -ki to a woman; أبو and أخو are irregular.',
      'A noun with “my” is already definite: no ال, and no “is”: أبي معلم.',
    ],
    words: [
      { term: 'جَدّ / جَدَّة (jadd / jadda)', means: 'grandfather / grandmother', say: 'JADD / JAD-da' },
      { term: 'عَمّ / عَمَّة (ʿamm / ʿamma)', means: 'father’s brother / father’s sister', say: 'ʿAMM / ʿAM-ma' },
      { term: 'خَال / خَالَة (khāl / khāla)', means: 'mother’s brother / mother’s sister', say: 'KHAAL / KHAA-la' },
      { term: 'جَدِّي (jaddī)', means: 'my grandfather', say: 'jad-DEE' },
      { term: 'جَدَّتِي (jaddatī)', means: 'my grandmother', say: 'jad-da-TEE' },
      { term: 'عَمِّي (ʿammī)', means: 'my uncle (father’s brother)', say: 'ʿam-MEE' },
      { term: 'خَالَتِي (khālatī)', means: 'my aunt (mother’s sister)', say: 'khaa-la-TEE' },
      { term: 'جَدُّكَ (jadduka)', means: 'your grandfather (to a man)', say: 'JAD-du-ka' },
      { term: 'أُسْرَة (usra)', means: 'family', say: 'OOS-ra' },
    ],
    homework: {
      deed: 'Make a family-tree page in Arabic and say it aloud',
      how: '1. On one sheet, draw a simple tree of your own family: you, parents, grandparents, aunts and uncles. 2. Label each person with the Arabic word and the “my” form, such as جدّتي. Mark the father’s side and mother’s side correctly. 3. Beside four of them write a sentence: أبي معلم, خالتي جميلة. 4. Say the whole tree aloud, recording it on your phone. 5. Keep the page and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab102-9',
    title: 'At the market stall: making labels that sell',
    minutes: 13,
    goals: [
      'Set up a phone or computer to type Arabic and check what you typed',
      'Make a clear two-language label for a product',
      'Spot the errors that make a label wrong or untrustworthy',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Here you use your Arabic the way people do at work. Today’s job: Abu Karim wants eight bilingual labels for his jars.',
        board: {
          title: 'ARAB 102 · On the job: labels',
          lines: [
            'The case: eight jars, Arabic and English labels',
            'Tools: an Arabic keyboard, a document, a dictionary',
            'Standards: right spelling, honest claims',
            'Result: a sheet he can print and approve',
          ],
        },
      },
      { say: 'This is real work. People are paid to make signs, menus and labels in two languages, and a wrong letter on a sign is easy for a customer to see.' },
      {
        say: 'First, tools. Your phone and computer can type Arabic. You add an Arabic keyboard once, and then switch to it whenever you need it.',
        board: {
          title: 'Your tools',
          lines: [
            'Phone: add an Arabic keyboard in the keyboard settings',
            'Document: Google Docs or Word, with a right-to-left setting',
            'Dictionary: Wiktionary or a dictionary app, to check',
            'Print: a plain, clear font, big enough to read',
          ],
        },
      },
      { say: 'Most typed Arabic has no vowel marks. You will write labels without them, but you still say the words with the vowels you know.' },
      {
        say: 'The eight jars. Notice that three English words you use come from these: sugar from سُكَّر, coffee from قَهْوَة, lemon from لَيْمُون.',
        board: {
          title: 'The eight labels',
          lines: [
            'سُكَّر  sugar      مِلْح  salt      شَاي  tea',
            'قَهْوَة  coffee      لَيْمُون  lemon',
            'زَعْفَرَان  saffron      فُلْفُل  pepper',
            'خُبْز  bread',
          ],
        },
      },
      { phrase: { text: 'سُكَّر', say: 'sukkar · SUK-kar', means: 'sugar' } },
      { phrase: { text: 'مِلْح', say: 'milḥ · MILH', means: 'salt' } },
      { speak: { text: 'لَيْمُون', say: 'laymūn · lay-MOON', means: 'lemon' } },
      {
        say: 'A good label has a clear layout. The Arabic goes first, big and centered. The English goes under it in the same style, so a customer sees both.',
        board: {
          title: 'Layout of one label',
          lines: [
            'سكر',
            'Sugar',
            'Arabic on top, large and centered',
            'English below, same font family, a little smaller',
          ],
        },
      },
      { say: 'Put each language on its own line. When Arabic and English share a line, the order of the words can jump around on screen and in print.' },
      { speak: { text: 'سُكَّر', say: 'sukkar · SUK-kar', means: 'sugar' } },
      { phrase: { text: 'شَاي', say: 'shāy · SHAAY', means: 'tea' } },
      { speak: { text: 'مِلْح', say: 'milḥ · MILH', means: 'salt' } },
      { phrase: { text: 'خُبْز', say: 'khubz · KHOOBZ', means: 'bread' } },
      {
        check: {
          ask: 'You type an Arabic word and its letters appear apart, not joined. What is the likely cause?',
          replies: ['The font or app is not handling Arabic joining; switch to one that does', 'Arabic letters never join on a computer', 'You must type each joined shape by hand', 'The word is spelled wrong'],
          right: 0,
          why: 'Arabic letters should join on their own as you type. If they come out apart or left to right, the app or font is the problem, not your spelling.',
        },
      },
      {
        say: 'Standards. Spell every word as a dictionary does. Check ة and ه, and ي against a look-alike letter. One letter changes the meaning.',
        board: {
          title: 'Four checks before printing',
          lines: [
            'Joined? Letters connect and read right to left',
            'Spelled as the dictionary spells it',
            'ة, ه and ي: right letters, right dots',
            'English matches the Arabic: same product',
          ],
        },
      },
      { say: 'And be honest. Never put a claim on a label you cannot back up: “organic,” “fresh today,” “halal.” If you do not know, ask the owner first.' },
      { say: 'Allergens are a special case. Packaged foods are regulated, in the U.S. by the FDA. For a stall’s loose spices, write only what the owner tells you.' },
      {
        lab: {
          title: 'Labeling Abu Karim’s jars',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim has eight jars and a pile of blank cards. You make the labels, and he checks your work.',
          steps: [
            {
              do: 'Open the first jar of white crystals',
              ask: 'Abu Karim says “حُلْو” (sweet). Which label goes on it?',
              replies: ['مِلْح (salt)', 'سُكَّر (sugar)', 'شَاي (tea)'],
              right: 1,
              why: 'Sukkar is sugar. The English word came from it. Milḥ is salt, and shāy is tea.',
            },
            {
              do: 'Check his hand-painted sign for tea',
              ask: 'It reads شاة. Which word did he mean?',
              replies: ['شاي (shāy, tea)', 'شاة (shāh, a sheep)', 'شاب (shāb, a young man)'],
              right: 0,
              why: 'Tea ends in ي. His sign ends in ة, which makes a different word, a sheep. One letter changes the meaning.',
            },
            {
              do: 'Type “سكر Sugar” on one line',
              ask: 'On screen the English and Arabic jump around. What is the fix?',
              replies: ['Put each language on its own line', 'Retype the Arabic backwards', 'Use capital letters'],
              right: 0,
              why: 'Mixed-direction lines can reorder. A line for the Arabic and a line for the English keeps both reading cleanly.',
            },
            { do: 'Hand him the eight cards', see: 'Abu Karim reads each aloud, right to left, and taps the jar. At the saffron card he stops and asks you to take out “finest in the world.” “Can we prove it?” he laughs. “No. So no.”' },
          ],
          record: 'Write one label in two lines, Arabic on top and English below.',
          after: 'Clear layout, correct spelling, honest words: that is a label an owner is glad to put on a jar.',
        },
      },
      {
        check: {
          ask: 'Abu Karim asks you to add “organic” to the saffron label. You do not know whether it is. What do you do?',
          replies: ['Add it, since customers like it', 'Ask him whether he can show it is true before printing it', 'Write it smaller so it is less noticeable', 'Put it in Arabic only'],
          right: 1,
          why: 'A claim on a label has to be true. If you cannot check it, ask the person responsible and leave it off until it is confirmed.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “sugar.”', accept: ['سُكَّر', 'سكر', 'sukkar', 'sukar', 'sukkr'], hint: 'suk… (the English word comes from it)' } },
      { translate: { ask: 'Write in Arabic or romanization: “salt.”', accept: ['مِلْح', 'ملح', 'milh', 'milḥ', 'mil7'], hint: 'mil… (starts with م)' } },
      {
        listen: {
          text: 'مِلْح',
          ask: 'Which jar did you hear?',
          replies: ['Salt', 'Sugar', 'Tea'],
          right: 0,
          why: 'Milḥ is salt, with the soft ḥ at the end. Sukkar is sugar and shāy is tea.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three things in your kitchen. Write each one’s Arabic word, checked in a dictionary.',
          example: 'sugar: sukkar. salt: milḥ. tea: shāy.',
        },
      },
      {
        say: 'Last, tell the owner what you did. A short message is enough: what you made, what you checked, and the one thing you need him to confirm.',
        board: {
          title: 'Your handoff to Abu Karim',
          lines: [
            'Hi Abu Karim, here are the eight labels.',
            'I checked each Arabic word in a dictionary.',
            'I left off claims I could not check: can you confirm them?',
            'Print on plain paper first, then on card.',
          ],
        },
      },
      { say: 'That message is what an employer would recognize: finished work, how it was checked, and what is still open. You can write it for any job.' },
    ],
    recap: [
      'Add an Arabic keyboard to your phone, and use an app and font that join the letters on their own.',
      'A good label: Arabic on top and large, English under it, each language on its own line.',
      'Check spelling in a dictionary: ة and ه, ي and its look-alike. One letter can change the word.',
      'Never print a claim you cannot back up, and write only what the owner tells you about ingredients.',
    ],
    words: [
      { term: 'سُكَّر (sukkar)', means: 'sugar', say: 'SUK-kar' },
      { term: 'مِلْح (milḥ)', means: 'salt', say: 'MILH' },
      { term: 'لَيْمُون (laymūn)', means: 'lemon', say: 'lay-MOON' },
      { term: 'شَاي (shāy)', means: 'tea', say: 'SHAAY' },
      { term: 'خُبْز (khubz)', means: 'bread', say: 'KHOOBZ' },
      { term: 'مَاء (māʾ)', means: 'water', say: 'MAA-ʾ' },
      { term: 'فُلْفُل (fulful)', means: 'pepper', say: 'FUL-ful' },
      { term: 'بِطَاقَة (biṭāqa)', means: 'a card, a tag', say: 'bi-TAA-qa' },
      { term: 'سِعْر (siʿr)', means: 'price', say: 'SIʿR' },
    ],
    homework: {
      deed: 'Make a bilingual label sheet for eight items in your kitchen',
      how: '1. Choose eight foods or drinks at home. 2. Look up each Arabic word in Wiktionary or a dictionary app and write it down. 3. Type the labels on a phone or computer with an Arabic keyboard: Arabic on one line, English on the next. 4. Check that every letter joins, and run the four checks on the board. 5. Print them or write them by hand on card, stick them on your own items with removable tape or sticky notes (ask the people you live with first), and take a photo.',
      link: 'https://en.wiktionary.org/wiki/Wiktionary:Main_Page',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab102-10',
    title: 'Forms and sign-in sheets: name, address, phone',
    minutes: 13,
    goals: [
      'Read the common labels on a registration form in Arabic',
      'Fill in a practice form about yourself, correctly',
      'Handle names, dates and other people’s data with care',
    ],
    steps: [
      {
        say: 'A community library gives out a bilingual registration form for new members. Your job today: read its Arabic boxes so you can fill in your own.',
        board: {
          title: 'ARAB 102 · On the job: forms',
          lines: [
            'The case: a library registration form',
            'Tools: a printed or PDF form, an ID, a pen',
            'Standards: accuracy, privacy, your own data only',
            'Result: a correct practice form',
          ],
        },
      },
      { say: 'Forms are everywhere: libraries, schools, banks, clinics. Reading the box labels is a small skill that opens a lot of doors in a new language.' },
      {
        say: 'Here are the labels you will meet on almost every form. Read each one aloud, right to left.',
        board: {
          title: 'The labels on a form',
          lines: [
            'الاِسْم   al-ism — name',
            'الْعُنْوَان   al-ʿunwān — address',
            'الْهَاتِف   al-hātif — phone',
            'التَّارِيخ   at-tārīkh — date',
            'التَّوْقِيع   at-tawqīʿ — signature',
          ],
        },
      },
      { phrase: { text: 'الاِسْم', say: 'al-ism · al-ISM', means: 'the name' } },
      { phrase: { text: 'الْعُنْوَان', say: 'al-ʿunwān · al-ʿun-WAAN', means: 'the address' } },
      { phrase: { text: 'الْهَاتِف', say: 'al-hātif · al-HAA-tif', means: 'the phone' } },
      { say: 'Notice the sun and moon letters you practiced. ال before ت is at-tārīkh, a sun letter. ال before ع is al-ʿunwān, a moon letter.' },
      { phrase: { text: 'اِسْتِمَارَة', say: 'istimāra · is-ti-MAA-ra', means: 'a form' } },
      { speak: { text: 'الاِسْم', say: 'al-ism · al-ISM', means: 'the name' } },
      { speak: { text: 'التَّارِيخ', say: 'at-tārīkh · at-TAA-reekh', means: 'the date' } },
      { speak: { text: 'التَّوْقِيع', say: 'at-tawqīʿ · at-taw-QEEʿ', means: 'the signature' } },
      {
        say: 'Some forms have more boxes. “Email” is الْبَرِيد الْإِلِكْتْرُونِيّ, al-barīd al-iliktrūnī, literally “the electronic mail.” Learn it as one chunk.',
        board: {
          title: 'More boxes',
          lines: [
            'اِسْتِمَارَة   istimāra — a form',
            'تَسْجِيل   tasjīl — registration',
            'البريد الإلكتروني   al-barīd al-iliktrūnī — email',
            'اسم الأب   ism al-ab — father’s name (a chunk)',
          ],
        },
      },
      { say: 'Names. In many Arab families a person is known by a given name and the father’s name, so a form may ask for both. Learn اسم الأب as one chunk.' },
      { say: 'Copy a name exactly as the person’s ID spells it. English spellings of Arabic names vary: Muhammad, Mohammed. The ID’s spelling counts.' },
      { say: 'If a form wants a name in Arabic letters, do not guess. Ask the person to spell it, or ask them to write it. Names have no single correct spelling.' },
      {
        check: {
          ask: 'A box is labeled الْعُنْوَان. What goes in it?',
          replies: ['The phone number', 'The address', 'The date', 'The signature'],
          right: 1,
          why: 'Al-ʿunwān is the address. The phone is al-hātif, the date at-tārīkh and the signature at-tawqīʿ.',
        },
      },
      {
        say: 'Dates cause real errors. Many Arabic-speaking places write day first: 3/4 is 3 April. The U.S. writes month first. Write the month in words.',
        board: {
          title: 'Dates: avoid mix-ups',
          lines: [
            '03/04/2026 is April 3 for a day-first reader',
            'It is March 4 for a month-first reader',
            'Safest: write the month in words: 3 April 2026',
            'Numbers: copy them the way the form shows them',
          ],
        },
      },
      { say: 'You will learn the Arabic digits in ARAB 103. For now, copy numbers just as the form prints them, or write them the usual way if it does not say.' },
      {
        say: 'Two rules of the work. One: fill in only your own form, and never guess another person’s details. Two: only the person signs. Never sign for another.',
        board: {
          title: 'Rules of the work',
          lines: [
            'Your own data only: never invent or guess another’s',
            'The person signs their own form',
            'Keep forms private: not on a desk, not in a photo',
            'If unsure, ask a staff member',
          ],
        },
      },
      {
        lab: {
          title: 'Practice form at the desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin volunteers at a community library, and she has a bilingual practice form for you to read.',
          steps: [
            {
              do: 'Find the address box',
              ask: 'Which label is the address?',
              replies: ['الْهَاتِف', 'الْعُنْوَان', 'التَّوْقِيع'],
              right: 1,
              why: 'Al-ʿunwān is the address. Al-hātif is the phone and at-tawqīʿ is the signature.',
            },
            {
              do: 'Fill in the name box',
              ask: 'A member’s ID spells his name Mohammed, but he usually writes Muhammad. Which do you copy?',
              replies: ['The ID’s spelling', 'The one that looks better', 'Your own guess'],
              right: 0,
              why: 'Official forms should match the ID. Spelling of Arabic names varies, so use what the document says.',
            },
            {
              do: 'Reach the signature line',
              ask: 'Who signs it?',
              replies: ['You, to save him time', 'The person the form is for', 'Whoever is nearest'],
              right: 1,
              why: 'The signature belongs to the person. Nobody signs another’s form for them.',
            },
            { do: 'Hand the practice form back', see: 'Yasmin checks your name, date and address boxes, and smiles at the date: “3 April 2026.” “Month in words,” she says. “That is what the clerks like.”' },
          ],
          record: 'Write the five labels, with the sun or moon sound of each ال.',
          after: 'Reading the labels is half the work of any form. The other half is care: right data, right person.',
        },
      },
      {
        check: {
          ask: 'A day-first reader sees 03/04/2026 on your form. Which date do they read?',
          replies: ['March 4, 2026', 'April 3, 2026', 'April 30, 2026', 'March 3, 2026'],
          right: 1,
          why: 'Day first means 3 April. A month-first reader would see March 4, so write the month in words and avoid the doubt.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “the name.”', accept: ['الاِسْم', 'الاسم', 'الإسم', 'al-ism', 'alism', 'al ism', 'al-esm'], hint: 'ال + ism' } },
      { translate: { ask: 'Write in Arabic or romanization: “the address.”', accept: ['الْعُنْوَان', 'العنوان', 'al-unwan', 'al-ʿunwan', 'al-unwaan', 'alunwan', 'al-3unwan'], hint: 'ال + ʿunwān' } },
      {
        listen: {
          text: 'التَّوْقِيع',
          ask: 'Which box did you hear?',
          replies: ['The signature', 'The date', 'The phone'],
          right: 0,
          why: 'At-tawqīʿ is the signature, with the sun-letter ت doubled after ال. At-tārīkh, the date, begins the same way but ends differently.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five form labels in Arabic and what goes in each box.',
          example: 'al-ism: my name. al-ʿunwān: my address. al-hātif: my phone.',
        },
      },
      { say: 'Good work. You can now read a form’s labels, fill in your own, and treat names and dates carefully. That is real, useful skill.' },
    ],
    recap: [
      'The common labels: الاسم name, العنوان address, الهاتف phone, التاريخ date, التوقيع signature.',
      'Copy a name exactly as the ID spells it, and never guess an Arabic spelling: ask.',
      'Dates: day-first and month-first readers differ, so write the month in words.',
      'Fill in only your own form; each person signs their own; keep forms private.',
    ],
    words: [
      { term: 'الاِسْم (al-ism)', means: 'the name', say: 'al-ISM' },
      { term: 'الْعُنْوَان (al-ʿunwān)', means: 'the address', say: 'al-ʿun-WAAN' },
      { term: 'الْهَاتِف (al-hātif)', means: 'the phone', say: 'al-HAA-tif' },
      { term: 'التَّارِيخ (at-tārīkh)', means: 'the date', say: 'at-TAA-reekh' },
      { term: 'التَّوْقِيع (at-tawqīʿ)', means: 'the signature', say: 'at-taw-QEEʿ' },
      { term: 'اِسْتِمَارَة (istimāra)', means: 'a form', say: 'is-ti-MAA-ra' },
      { term: 'تَسْجِيل (tasjīl)', means: 'registration', say: 'tas-JEEL' },
      { term: 'بَرِيد (barīd)', means: 'mail, post', say: 'ba-REED' },
    ],
    homework: {
      deed: 'Make and fill in a practice form in Arabic about yourself',
      how: '1. On paper or in a document, write a form with seven boxes in Arabic: name, father’s name, address, phone, email, date, signature. 2. Fill it in with practice details: your real name, but a made-up address and phone. 3. Write the date with the month in words. 4. Read each label aloud. 5. Check each label’s spelling in Wiktionary. Keep the form and photograph it.',
      link: 'https://en.wiktionary.org/wiki/Wiktionary:Main_Page',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab102-11',
    title: 'Your first messages: a note to a language partner',
    minutes: 12,
    goals: [
      'Write a short, polite first message in Arabic with what you know',
      'Use phone tools and a translator carefully, as a check only',
      'Keep your personal details safe when you write to strangers',
    ],
    steps: [
      {
        say: 'Your case today: you join a language-exchange app, such as Tandem or HelloTalk, and want to write a first message to a partner in Arabic.',
        board: {
          title: 'ARAB 102 · On the job: messages',
          lines: [
            'The case: a first note to a language partner',
            'Tools: the phone’s Arabic keyboard, a dictionary',
            'Standards: polite, simple, safe',
            'Result: a message you are proud to send',
          ],
        },
      },
      { say: 'Written messages are part of real work in Arabic too: customers, colleagues, hosts. A short, correct, friendly note beats a long, wrong one.' },
      {
        say: 'Start with a greeting. السَّلَامُ عَلَيْكُمْ you know from ARAB 101. Then أَهْلًا. Then say who you are: اِسْمِي, and then your name.',
        board: {
          title: 'A first message',
          lines: [
            'السلام عليكم! أهلا!',
            'اسمي ...   (your name)',
            'أنا طالب   (a man)   ·   أنا طالبة   (a woman)',
            'شكرا!',
          ],
        },
      },
      { phrase: { text: 'أَهْلًا', say: 'ahlan · AH-lan', means: 'hello, welcome' } },
      { phrase: { text: 'اِسْمِي', say: 'ismī · is-MEE', means: 'my name (is)' } },
      { say: 'Add something about your family. You know the pattern: أُسْرَتِي كَبِيرَة, my family is big. أَخِي صَغِير, my brother is small, or young.' },
      { speak: { text: 'أُسْرَتِي كَبِيرَة', say: 'usratī kabīra · OOS-ra-tee ka-BEE-ra', means: 'My family is big' } },
      { speak: { text: 'أَخِي صَغِير', say: 'akhī ṣaghīr · a-KHEE sa-GHEER', means: 'My brother is small' } },
      {
        say: 'Your name has no fixed Arabic spelling. Do not guess. Write it in Latin letters and ask your partner how they would write it in Arabic.',
        board: {
          title: 'Writing your name',
          lines: [
            'Names move between alphabets by sound, not by rule',
            'Several spellings are fine; ask your partner',
            'Keep your name on its own line',
            'Learn the Arabic spelling they give you',
          ],
        },
      },
      { say: 'Typing tip: some keyboards offer the vowel marks on a long press, but people leave them out. Write plain letters, and say the words with the vowels.' },
      { say: 'Your partner may write in their own dialect, which differs from your book. That is normal. Ask what a word means; people enjoy that.' },
      { say: 'Keep it short. Four lines you can say aloud are better than ten you cannot. If you can say it, you can answer when they reply.' },
      { phrase: { text: 'صَدِيقِي', say: 'ṣadīqī · sa-DEE-qee', means: 'my friend (a man)' } },
      { phrase: { text: 'رِسَالَة', say: 'risāla · ri-SAA-la', means: 'a message' } },
      {
        say: 'A translator app is a second opinion, not a writer. It can mislead on short phrases. Never send something you cannot read yourself.',
        board: {
          title: 'Using a translator wisely',
          lines: [
            'Write the message yourself first',
            'Use the app to check it, not to write it',
            'If the app disagrees, look in a dictionary',
            'Never send a long text you cannot read',
          ],
        },
      },
      {
        check: {
          ask: 'You are not sure your message is right. What is the best use of a translator app?',
          replies: ['Write the whole message with it and send it', 'Check what you wrote, then look up anything that differs', 'Ask it to write in a fancier style', 'Do not check at all'],
          right: 1,
          why: 'Write it yourself first, then use the app as a check. If it shows a difference, a dictionary or your partner can settle it.',
        },
      },
      {
        check: {
          ask: 'Which first message follows the lesson’s advice?',
          replies: ['A greeting, your name, a short line, thanks', 'Your address and phone, so they can reach you', 'A long text written wholly by a translator', 'Only your photo'],
          right: 0,
          why: 'Keep it short, polite and safe. An address and phone are private, and a text you cannot read is one you cannot stand behind.',
        },
      },
      { say: 'Safety comes first. A friendly partner is still a stranger. Keep your address, phone, school, workplace and your family’s full names to yourself.' },
      { say: 'Stay inside the app until you know the person well. If anyone presses you for details or money, stop and use the app’s block and report tools.' },
      {
        lab: {
          title: 'Reading a partner’s reply',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has printed a practice reply from a language partner, and she wants you to read it and answer safely.',
          steps: [
            {
              do: 'Read the reply: أهلا وسهلا! هذا أخي. هو طالب.',
              ask: 'What does she tell you about this person?',
              replies: ['He is her brother and a student', 'He is her father and a teacher', 'He is her friend and a teacher'],
              right: 0,
              why: 'Hādhā akhī is “this is my brother,” and huwa ṭālib is “he is a student.” Same patterns as lessons 3 and 4.',
            },
            {
              do: 'Read her next line: وهذه أختي. هي معلمة.',
              ask: 'What is her sister?',
              replies: ['A student', 'A teacher', 'Her mother'],
              right: 1,
              why: 'Hiya muʿallima is “she is a teacher.” The ة shows it is a woman, and hādhihi ukhtī is “this is my sister.”',
            },
            {
              do: 'The next message asks for your home address',
              ask: 'It is the very first day of chatting. What do you do?',
              replies: ['Send it, since she was friendly', 'Politely keep it private and keep chatting in the app', 'Send your school’s address instead'],
              right: 1,
              why: 'Never give an address or school to someone you have just met online. A kind person will understand.',
            },
            { do: 'Send your own reply', see: 'You type “شكرا! أخي صغير.” on your keyboard. Yasmin reads it over: no joined letters broken, no personal details. “Send it,” she says. “That is a good first note.”' },
          ],
          record: 'Write a three-line first message, using what you have learned.',
          after: 'A short note, correctly joined, with safe details only. That is what a good first message looks like.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “a message.”', accept: ['رِسَالَة', 'رسالة', 'رساله', 'risala', 'risalah', 'resala', 'risaala'], hint: 'ri… (three pieces)' } },
      { translate: { ask: 'Write in Arabic or romanization: “my friend” (a male friend).', accept: ['صَدِيقِي', 'صديقي', 'sadiqi', 'sadiqee', 'sadeeqi', 'sadeeqee', 'ṣadiqi'], hint: 'ṣadīq + ī' } },
      {
        listen: {
          text: 'أَخِي صَغِير',
          ask: 'What did you hear?',
          replies: ['My brother is small', 'My sister is big', 'My father is a teacher'],
          right: 0,
          why: 'Akhī is “my brother” and ṣaghīr is small, or young. Nothing tells you “is”: the two words together are the sentence.',
        },
      },
      { speak: { text: 'شُكْرًا', say: 'shukran · SHUK-ran', means: 'Thank you' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what makes a good first message to a language partner?',
          look: ['greeting', 'short', 'name', 'safe', 'check'],
          model: 'A good first message starts with a greeting, says your name, adds a line or two you can say correctly, and shares no personal details. Check it before sending.',
        },
      },
      { say: 'Well done. You can write to a real person now. In the next lesson: what you can and cannot do when you meet someone who speaks Arabic and needs help.' },
    ],
    recap: [
      'A good first message: a greeting, your name, one or two simple lines, and thanks.',
      'Your name has no fixed Arabic spelling; ask your partner how they would write it.',
      'A translator is a second opinion: write it yourself first, and never send what you cannot read.',
      'Keep address, phone, school, workplace and family names private with people you have just met.',
    ],
    words: [
      { term: 'أَهْلًا (ahlan)', means: 'hello, welcome', say: 'AH-lan' },
      { term: 'اِسْمِي (ismī)', means: 'my name (is)', say: 'is-MEE' },
      { term: 'رِسَالَة (risāla)', means: 'a message, a letter', say: 'ri-SAA-la' },
      { term: 'صَدِيق / صَدِيقَة (ṣadīq / ṣadīqa)', means: 'friend (m / f)', say: 'sa-DEEQ / sa-DEE-qa' },
      { term: 'صَدِيقِي (ṣadīqī)', means: 'my friend (m)', say: 'sa-DEE-qee' },
      { term: 'لُغَة (lugha)', means: 'language', say: 'LU-gha' },
      { term: 'الْعَرَبِيَّة (al-ʿarabiyya)', means: 'Arabic (the language)', say: 'al-ʿa-ra-BIY-ya' },
      { term: 'أُسْرَتِي (usratī)', means: 'my family', say: 'OOS-ra-tee' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
    ],
    homework: {
      deed: 'Write and send a short first message in Arabic to a real person',
      how: '1. Write a message of four lines: a greeting, your name, one line about your family, thanks. Use only words you know. 2. Type it on your phone’s Arabic keyboard and check that every letter joins. 3. Check it against a dictionary or a translator app, and fix any difference. 4. Send it to a real person: your teacher, a classmate or a language-app partner. If you have no one yet, save it in your notes and send it when you do. 5. Do not include personal details beyond your first name.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab102-12',
    title: 'The welcome desk: what a beginner can and cannot do',
    minutes: 13,
    goals: [
      'Welcome an Arabic-speaking visitor with a few words and a sign',
      'Know the limits of a beginner’s help, especially with health and legal papers',
      'Hand a visitor’s need to the right person in writing',
    ],
    steps: [
      {
        say: 'Imagine you volunteer at a library welcome desk. An Arabic-speaking family comes in. The skill today is as much about limits as about words.',
        board: {
          title: 'ARAB 102 · On the job: the welcome desk',
          lines: [
            'The case: a family at a library desk',
            'Tools: a greeting, a sign, a phone line to staff',
            'Standards: honesty about your level, no interpreting',
            'Result: a clear note to the right person',
          ],
        },
      },
      { say: 'You are a beginner, and that is fine. A beginner can do real good: be warm, point the way, and find someone who can help further.' },
      {
        say: 'What you can do: greet them, show them where things are, and say who you are. What you must not do: explain papers about health, law or immigration.',
        board: {
          title: 'You can / you must not',
          lines: [
            'Can: greet, smile, point, show the sign-in sheet',
            'Can: say your name and أنا طالب / طالبة',
            'Must not: translate medical, legal or school forms',
            'Must not: pretend to be fluent',
          ],
        },
      },
      { phrase: { text: 'أَهْلًا وَسَهْلًا', say: 'ahlan wa-sahlan · AH-lan wa-SAH-lan', means: 'Welcome' } },
      { phrase: { text: 'ضَيْف', say: 'ḍayf · DAYF', means: 'a guest' } },
      { phrase: { text: 'هَذِهِ مَكْتَبَة', say: 'hādhihi maktaba · HAA-dhi-hi mak-TA-ba', means: 'This is a library' } },
      { phrase: { text: 'هَذَا مَكْتَب', say: 'hādhā maktab · HAA-dhaa MAK-tab', means: 'This is an office, a desk' } },
      { speak: { text: 'أَهْلًا وَسَهْلًا', say: 'ahlan wa-sahlan · AH-lan wa-SAH-lan', means: 'Welcome' } },
      { say: 'Why the limit? A wrong word on a medical or legal paper can hurt someone. Trained interpreters learn the special words and keep things private.' },
      { say: 'You will not always know the answer, and that is fine. “I will find someone” is a complete and respectful sentence, in any language.' },
      { say: 'In the U.S., many hospitals, courts and public offices are expected to provide a qualified interpreter, often by phone. Ask your site what it uses.' },
      { say: 'Never ask a child to interpret for a parent about something serious. It is a heavy job for a child, and it is unfair to them.' },
      {
        say: 'Be honest about your level. A short Arabic line and an English card is better than a long, wrong sentence. “I’m a beginner” is a polite thing to say.',
        board: {
          title: 'Honest, kind, useful',
          lines: [
            'Say your level in plain English on a small card',
            'Use the few Arabic words you are sure of',
            'Go slowly, smile, and let them lead',
            'Find a staff member or interpreter for anything serious',
          ],
        },
      },
      {
        check: {
          ask: 'A father hands you a clinic consent form and asks you to explain it. What do you do?',
          replies: ['Explain as best you can with your Arabic', 'Say you cannot, and call a staff member or an interpreter', 'Ask his teenage daughter to translate it for you', 'Tell him to sign it anyway'],
          right: 1,
          why: 'A consent form is a medical and legal paper. A beginner’s guess could harm him, so the right step is a qualified interpreter or a staff member.',
        },
      },
      {
        say: 'A handoff note has four parts. Who is here. What you did. What they need. What you are asking for. Put them in that order every time.',
        board: {
          title: 'A handoff note',
          lines: [
            'Who: a family who speak Arabic, at the front desk',
            'Done: I welcomed them; I did not translate anything',
            'Need: help with a clinic form',
            'Ask: please call an interpreter',
          ],
        },
      },
      { say: 'Dialects. The family may speak a dialect unlike your textbook Arabic. If they do not follow you, slow down and use gestures, not more words.' },
      {
        lab: {
          title: 'The visitor at the desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin plays a visitor who has just come in. You play the volunteer, and you decide each response.',
          steps: [
            {
              do: 'Yasmin walks in. Greet her',
              ask: 'Which greeting is right?',
              replies: ['أَهْلًا وَسَهْلًا', 'شُكْرًا', 'لَا'],
              right: 0,
              why: 'Ahlan wa-sahlan is “welcome.” Shukran is thank you and lā is no.',
            },
            {
              do: 'She holds out a clinic form and asks for help',
              ask: 'What is your response?',
              replies: ['Translate as best you can', 'Say you cannot, and fetch a staff member or an interpreter line', 'Ask her child to translate'],
              right: 1,
              why: 'A health form is not a beginner’s job. Say it kindly, and find someone qualified.',
            },
            { do: 'Write a note for the staff', see: 'You write: “A family who speak Arabic is at the front desk. I welcomed them. They need help with a clinic form. I did not translate it. Can you call an interpreter?” Yasmin nods: “Clear, honest, and kind.”' },
            { do: 'Wave her to the sign-in sheet', see: 'Yasmin signs in with her own hand and looks at you gratefully: “شُكْرًا.” You have made her feel welcome, and you have not overstepped. That is the whole skill.' },
          ],
          record: 'Write the handoff note in your own words, in English.',
          after: 'A warm welcome, honest limits and a clear handoff: that is what a good volunteer does every day.',
        },
      },
      {
        check: {
          ask: 'Which short note is the best handoff to the staff?',
          replies: ['“Someone is here and needs help.”', '“Arabic-speaking family at the desk need help with a form. Please call an interpreter.”', '“I translated the form for them. All done.”', '“Please send a child to help.”'],
          right: 1,
          why: 'It says who, what you did, what they need and what you want done. The others are vague, unsafe or unfair.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “a guest.”', accept: ['ضَيْف', 'ضيف', 'dayf', 'dhayf', 'daif', 'dhaif', 'ḍayf'], hint: 'ḍ… (a heavy d), then ayf' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is a library.”', accept: ['هَذِهِ مَكْتَبَة', 'هذه مكتبة', 'هذه مكتبه', 'hadhihi maktaba', 'hathihi maktaba', 'hadhihi maktabah', 'hathihi maktabah'], hint: 'hādhihi … (maktaba is feminine)' } },
      {
        listen: {
          text: 'هَذَا مَكْتَب',
          ask: 'What did you hear?',
          replies: ['This is an office, a desk', 'This is a library', 'This is a guest'],
          right: 0,
          why: 'Maktab, with no ة, is a desk or an office. Maktaba, with ة, is a library. One ending changes the word, as in the dictionary.',
        },
      },
      { speak: { text: 'ضَيْف', say: 'ḍayf · DAYF', means: 'a guest' } },
      { speak: { text: 'هَذَا مَكْتَب', say: 'hādhā maktab · HAA-dhaa MAK-tab', means: 'This is an office, a desk' } },
      { say: 'Practice makes this easy. A short note, written the same way each time, is something a busy desk can act on in ten seconds.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a handoff note in English for a visitor who needs help you cannot give.',
          example: 'A family is at the desk and speaks Arabic. I welcomed them. They need … Please call …',
        },
      },
      { say: 'Good. Knowing your limits is a professional skill in every field, not only in languages. Unit 4 starts now: your own project, in four steps.' },
    ],
    recap: [
      'A beginner can welcome, point and introduce; a beginner must not translate health, legal or school papers.',
      'In the U.S., many places provide qualified interpreters, often by phone; never ask a child to interpret something serious.',
      'Be honest about your level, go slowly, and use the few words you are sure of.',
      'A good handoff note: who is here, what you did, what they need, what you ask for.',
    ],
    words: [
      { term: 'أَهْلًا وَسَهْلًا (ahlan wa-sahlan)', means: 'welcome', say: 'AH-lan wa-SAH-lan' },
      { term: 'ضَيْف (ḍayf)', means: 'guest', say: 'DAYF' },
      { term: 'مَكْتَب (maktab)', means: 'office, desk', say: 'MAK-tab' },
      { term: 'مَكْتَبَة (maktaba)', means: 'library, bookshop', say: 'mak-TA-ba' },
      { term: 'عَائِلَة (ʿāʾila)', means: 'family', say: 'ʿAA-ʾi-la' },
      { term: 'مُوَظَّف (muwaẓẓaf)', means: 'employee, staff member', say: 'mu-waz-ZAF' },
      { term: 'مُتَرْجِم (mutarjim)', means: 'translator', say: 'mu-TAR-jim' },
      { term: 'مُسَاعَدَة (musāʿada)', means: 'help', say: 'mu-SAA-ʿa-da' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
    ],
    homework: {
      deed: 'Make a bilingual welcome card and write a handoff note',
      how: '1. On a sheet or card, write in Arabic: أهلا وسهلا, هذه مكتبة, and your name with أنا طالب or أنا طالبة. Below it write in English: “I am a beginner. I will find someone who can help.” 2. Write a short English handoff note for an imagined visitor who needs help with a form. 3. Look on the website of a library or hospital near you for its language assistance page, and note what it offers. 4. Show the card to someone who reads Arabic if you can, and ask them to check it. Keep the card, the note and your notes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab102-13',
    title: 'Plan it: a labeled home and a family page',
    minutes: 12,
    goals: [
      'Choose a project small enough to finish in four sittings',
      'Build a checked word table with gender noted',
      'Decide the layout, the privacy rules and what “done” means',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one real project, in your own home, and keep it. Today is the plan, which is half the project.',
        board: {
          title: 'ARAB 102 · Your project',
          lines: [
            'Bayti: “my home” in Arabic',
            '12 things at home, each with a label card',
            '6 family members on a “my family” page',
            'A 60-second recording of you reading it all',
          ],
        },
      },
      { say: 'Why this project? It uses everything from this class: joined script, the marks, ال, sentences with no “is,” and my and your.' },
      { say: 'Step one: choose twelve things in your home. Pick things you can see and touch: a door, a window, a table, a chair, a key, a bed, a lamp.' },
      { phrase: { text: 'سَرِير', say: 'sarīr · sa-REER', means: 'a bed' } },
      { phrase: { text: 'مِصْبَاح', say: 'miṣbāḥ · mis-BAAH', means: 'a lamp' } },
      {
        say: 'Step two: look up every word. A dictionary or Wiktionary shows the spelling, the marks, and whether it is masculine or feminine.',
        board: {
          title: 'The word table',
          lines: [
            'Arabic · how to say it · English',
            'm or f (masculine or feminine)',
            'Checked in a dictionary: tick when done',
            'Example: بَاب · bāb · door · m · ✓',
          ],
        },
      },
      { say: 'Wiktionary is free and marks each noun m or f: use it and tick each word. Hans Wehr’s Arabic-English dictionary is the standard print one, for later.' },
      { speak: { text: 'هَذَا سَرِير', say: 'hādhā sarīr · HAA-dhaa sa-REER', means: 'This is a bed' } },
      { speak: { text: 'هَذَا مِصْبَاح', say: 'hādhā miṣbāḥ · HAA-dhaa mis-BAAH', means: 'This is a lamp' } },
      {
        say: 'Step three: the label style. Use the bare noun, as a dictionary lists it: باب, not الباب. Choose one style and use it on all twelve cards.',
        board: {
          title: 'The cards',
          lines: [
            'One card per thing: the Arabic word, large',
            'Small below: how to say it, and the English',
            'Same style on all twelve',
            'Removable tape or sticky notes only',
          ],
        },
      },
      { say: 'The family page uses your “my” forms: هذا أبي, هذه أمي, and a word about each: أخي صغير. Choose six people. Only write what is true.' },
      { say: 'Privacy matters. Use the relationship word, not full names. Ask before photographing a relative. Keep the page private unless everyone agrees.' },
      {
        check: {
          ask: 'Why does the word table note m or f for each noun?',
          replies: ['It decides هذا or هذه and whether the adjective takes ة', 'It decides how many dots the word has', 'It tells you how to spell the word', 'It is only decoration'],
          right: 0,
          why: 'Gender chooses هذا or هذه and the adjective’s ending. Noting it in the table prevents most of the mistakes you practiced in Unit 2.',
        },
      },
      {
        say: 'Step four: the timeline. Four sittings, one for each lesson. Plan today, make next, check after that, show last. Write the dates on your calendar.',
        board: {
          title: 'Four sittings',
          lines: [
            '1  Plan: word table, list, layout (today)',
            '2  Make: write the cards and the page',
            '3  Check: proofread and improve',
            '4  Show: photo, recording, one short write-up',
          ],
        },
      },
      { say: 'Keep the scope small. Twelve things and six people is plenty. A smaller project you finish is worth more than a huge one left half done.' },
      { say: 'Decide what “done” looks like now: twelve cards on twelve things, one family page, one recording, and each word checked in a dictionary.' },
      {
        lab: {
          title: 'Building the word table with Yasmin',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin is making her own labeled-home project, and she asks you to help her fill the first lines of her table.',
          steps: [
            {
              do: 'Look up سَرِير, a bed',
              ask: 'The dictionary says m. What does that tell you?',
              replies: ['Masculine: use هَذَا and no ة on its adjective', 'Feminine: use هَذِهِ', 'A plural word'],
              right: 0,
              why: 'M is masculine, so هذا سرير and an adjective with no ة: هذا سرير كبير.',
            },
            {
              do: 'Look up مِصْبَاح, a lamp',
              ask: 'It is masculine too. How do you say “This is a lamp”?',
              replies: ['هَذِهِ مِصْبَاح', 'هَذَا مِصْبَاح', 'مِصْبَاح هَذَا'],
              right: 1,
              why: 'Masculine noun, so هَذَا, then the noun: هذا مصباح.',
            },
            {
              do: 'Yasmin’s first list has forty things',
              ask: 'What do you advise?',
              replies: ['Keep going: more is better', 'Cut it to twelve you can finish and check', 'Drop the checking step'],
              right: 1,
              why: 'A project that is small enough to finish and check beats a big one that is never done.',
            },
            { do: 'Tick the first lines of the table', see: 'Yasmin writes سرير, m, ✓ and مصباح, m, ✓ in her table. She smiles at the neat columns: “Now it is a plan, not a wish.”' },
          ],
          record: 'Write your first four table lines: Arabic, how to say it, English, m or f.',
          after: 'A table like this is how translators and sign makers start every job. You have just done the same.',
        },
      },
      {
        check: {
          ask: 'You want to put a cousin’s full name and photo on your family page. What do you do?',
          replies: ['Do it, since it is your page', 'Ask the cousin first, and use only the relationship word if unsure', 'Post it online right away', 'Use a fake photo'],
          right: 1,
          why: 'A person’s name and photo are theirs. Ask first, use “my cousin” instead of a name when unsure, and keep the page private by default.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “a list.”', accept: ['قَائِمَة', 'قائمة', 'قائمه', 'qaima', 'qaaima', 'qa’ima', 'qaa’ima', 'qa-ima'], hint: 'qā… (a feminine word)' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is a bed.”', accept: ['هَذَا سَرِير', 'هذا سرير', 'hadha sarir', 'hatha sarir', 'hadha sareer', 'hatha sareer'], hint: 'hādhā … (masculine)' } },
      {
        listen: {
          text: 'قَائِمَة',
          ask: 'Which word did you hear?',
          replies: ['A list', 'A plan', 'A word'],
          right: 0,
          why: 'Qāʾima is a list. Khuṭṭa is a plan, and kalima is a word.',
        },
      },
      { phrase: { text: 'خُطَّة', say: 'khuṭṭa · KHUT-ta', means: 'a plan' } },
      { phrase: { text: 'قَائِمَة', say: 'qāʾima · QAA-ʾi-ma', means: 'a list' } },
      { speak: { text: 'خُطَّتِي', say: 'khuṭṭatī · khut-ta-TEE', means: 'my plan' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the twelve things you will label, and mark each m or f once you have looked it up.',
          example: 'door m, window f, table f, chair m, key m, bed m, lamp m …',
        },
      },
      { say: 'Good. Your homework is the plan itself: the table, the list of six people and the four dates. Next time you make the cards.' },
    ],
    recap: [
      'The project: twelve labeled things, one family page of six people, and a 60-second recording.',
      'Build a word table: the Arabic, how to say it, the English, m or f, and a tick for “checked in a dictionary.”',
      'Use the bare noun on the cards, one style throughout, and removable tape only.',
      'Keep the scope small, keep family details private, and define “done” before you start.',
    ],
    words: [
      { term: 'خُطَّة (khuṭṭa)', means: 'a plan', say: 'KHUT-ta' },
      { term: 'قَائِمَة (qāʾima)', means: 'a list', say: 'QAA-ʾi-ma' },
      { term: 'كَلِمَة (kalima)', means: 'a word', say: 'ka-LI-ma' },
      { term: 'سَرِير (sarīr)', means: 'bed', say: 'sa-REER' },
      { term: 'مِصْبَاح (miṣbāḥ)', means: 'lamp', say: 'mis-BAAH' },
      { term: 'مُذَكَّر (mudhakkar)', means: 'masculine', say: 'mu-dhak-KAR' },
      { term: 'مُؤَنَّث (muʾannath)', means: 'feminine', say: 'mu-ʾan-NATH' },
      { term: 'بَيْتِي (baytī)', means: 'my house, my home', say: 'bay-TEE' },
    ],
    homework: {
      deed: 'Write your project plan: word table, family list, four dates',
      how: '1. Choose twelve things in your home. 2. Make a table with one line each: Arabic, how to say it, English, m or f. 3. Look up each in Wiktionary or a dictionary and tick it. 4. List six relatives by relationship (no full names). 5. Write four sitting dates on your calendar and a sentence saying what “done” means. 6. Photograph the table and the plan.',
      link: 'https://en.wiktionary.org/wiki/Wiktionary:Main_Page',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab102-14',
    title: 'Make it: writing the cards and the family page',
    minutes: 13,
    goals: [
      'Write Arabic words by hand: body first, dots next, marks last',
      'Make twelve clear cards and put them on things at home',
      'Write a family page and record yourself reading it',
    ],
    steps: [
      {
        say: 'Today you make the project. You are not typing today: you write by hand, the way calligraphers do, because handwriting teaches the letters better.',
        board: {
          title: 'ARAB 102 · Making the cards',
          lines: [
            'Pencil outline first, on a guide line',
            'Body of the word, then every dot, then the marks',
            'One style on all twelve cards',
            'Then the family page and the recording',
          ],
        },
      },
      { say: 'You need little: paper or cards, a pencil, a marker or pen, a ruler, and removable tape or sticky notes. A broad marker stands in for a reed pen.' },
      {
        say: 'Calligraphers write with a qalam, a reed cut to a slanted tip, and size every letter from one shape. Borrow the idea: even size, even line.',
        board: {
          title: 'Hand-writing rules',
          lines: [
            'Draw a straight guide line with a ruler',
            'Write the body of the word along the line',
            'Lift the pen after ا د ذ ر ز و',
            'Dots last, then the vowel marks',
          ],
        },
      },
      { phrase: { text: 'قَلَم', say: 'qalam · QA-lam', means: 'a pen' } },
      { phrase: { text: 'مِسْطَرَة', say: 'misṭara · mis-TA-ra', means: 'a ruler' } },
      { say: 'Why dots last? Writing the body of the word in one flow keeps the joins smooth. The dots come after, so you never break the line to place them.' },
      { phrase: { text: 'وَرَقَة', say: 'waraqa · wa-RA-qa', means: 'a sheet of paper' } },
      { say: 'Do one card as a test, and look at it from across the room. If you can read it from there, the size is right. If not, make the next one bigger.' },
      { phrase: { text: 'حِبْر', say: 'ḥibr · HIBR', means: 'ink' } },
      { speak: { text: 'هَذَا قَلَم', say: 'hādhā qalam · HAA-dhaa QA-lam', means: 'This is a pen' } },
      { say: 'Make the card large enough to read from a step away. Put the Arabic big at the top and the small line of how to say it and the English under it.' },
      { say: 'On sun-letter words the ل is still written: you write الشارع with ال. The shadda shows how it sounds. But on your bare-noun cards this does not arise.' },
      { speak: { text: 'هَذِهِ وَرَقَة', say: 'hādhihi waraqa · HAA-dhi-hi wa-RA-qa', means: 'This is a sheet of paper' } },
      {
        say: 'The family page. Write each line on its own row: هذا أبي, هو معلم. هذه أمي, هي طالبة. Six people, one short line each, true things only.',
        board: {
          title: 'My family page',
          lines: [
            'هَذَا أَبِي. هُوَ مُعَلِّم.',
            'هَذِهِ أُمِّي. هِيَ طَالِبَة.',
            'هَذَا أَخِي. هُوَ صَغِير.',
            'Six lines: gender of هذا/هذه matches the person',
          ],
        },
      },
      { say: 'Work in short bursts. Three or four cards, then a break. Tired hands make crooked letters, and crooked letters make wrong words.' },
      { say: 'Check ة and ت as you write: أُخْتِي, جَدَّتِي. And keep the shadda on أُمِّي. These are the places where mistakes hide.' },
      {
        say: 'Last, the recording. Say all twelve words and the six family lines into your phone. Aim for about a minute. You are the only audience for now.',
        board: {
          title: 'The recording',
          lines: [
            'Twelve words, each said once, slowly',
            'Six family lines',
            'About sixty seconds in all',
            'Listen back once: mark any word you stumbled on',
          ],
        },
      },
      {
        lab: {
          title: 'Writing a card with Yasmin',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin is writing a card for her own door, and she lets you watch, and then try one yourself.',
          steps: [
            {
              do: 'Watch her write باب',
              ask: 'When does she place the dots?',
              replies: ['After the body of the word is done', 'Before each letter', 'Never: Arabic has none'],
              right: 0,
              why: 'The body of the word comes first, then the dots, then any marks. It keeps the line of the word smooth.',
            },
            {
              do: 'She writes سيارة and lifts her pen',
              ask: 'Where does she lift it?',
              replies: ['After ا and after ر', 'After every single letter', 'Nowhere'],
              right: 0,
              why: 'ا and ر never join forward, so she lifts the pen after each: سيا | ر | ة.',
            },
            {
              do: 'Look at her ruled line',
              ask: 'What is the guide line for?',
              replies: ['To keep every letter on one even line and size', 'To underline the word', 'To cross out mistakes'],
              right: 0,
              why: 'A straight line keeps the word level. Uneven writing is the quickest way to make a card look wrong.',
            },
            { do: 'Write your own card', see: 'You write بَاب in pencil, ink the body, then the dot under each ب, then the short-vowel marks. Yasmin holds it up to the window: “خَطُّكَ جَمِيل.” Your handwriting is beautiful.' },
          ],
          record: 'Write your first card and note which step felt hardest.',
          after: 'Body, dots, marks: slow at first, then it becomes rhythm. Twelve cards will teach your hand the shapes.',
        },
      },
      {
        check: {
          ask: 'A card shows ش ا ر ع with the ر joined to the ع. What is wrong?',
          replies: ['ر never joins forward: lift the pen after it', 'The ع is too small', 'ش should be joined to ر', 'Nothing is wrong'],
          right: 0,
          why: 'ر is one of the six that never join forward. The ع must start a new piece, so the pen lifts after the ر.',
        },
      },
      {
        check: {
          ask: 'What is the best order for writing a card by hand?',
          replies: ['Marks, then dots, then the body', 'Dots, then marks, then the body', 'Pencil guide and outline, body of the word, dots, then marks', 'All at once, as fast as possible'],
          right: 2,
          why: 'Outline first, body in one flow, then dots, then marks. It keeps joins smooth and mistakes cheap to fix.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “a sheet of paper.”', accept: ['وَرَقَة', 'ورقة', 'ورقه', 'waraqa', 'waraqah', 'waraka'], hint: 'wa… (three pieces)' } },
      { translate: { ask: 'Write in Arabic or romanization: “ink.”', accept: ['حِبْر', 'حبر', 'hibr', 'ḥibr', '7ibr'], hint: 'ḥi… (starts with ح)' } },
      {
        listen: {
          text: 'خَطّ',
          ask: 'Which word did you hear?',
          replies: ['Handwriting', 'Ink', 'A ruler'],
          right: 0,
          why: 'Khaṭṭ is handwriting or calligraphy. Ḥibr is ink and misṭara a ruler. Yasmin’s compliment used it: khaṭṭuka jamīl.',
        },
      },
      { speak: { text: 'خَطُّكَ جَمِيل', say: 'khaṭṭuka jamīl · KHAT-tu-ka ja-MEEL', means: 'Your handwriting is beautiful' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the order of making a card, and the place you will put your first card.',
          example: 'Pencil line, body of the word, dots, marks. First card: the door.',
        },
      },
      { say: 'Your homework is the make: twelve cards, one family page and the recording. Take your time, and enjoy seeing your house in Arabic.' },
    ],
    recap: [
      'Write by hand: a guide line, then the body of the word, then every dot, then the marks.',
      'Lift the pen after ا د ذ ر ز و; the next letter starts a new piece.',
      'One style on twelve cards, large and clear, stuck on with removable tape.',
      'The family page uses هذا/هذه and “my” forms; the recording is about a minute, every word said slowly.',
    ],
    words: [
      { term: 'وَرَقَة (waraqa)', means: 'a sheet of paper', say: 'wa-RA-qa' },
      { term: 'قَلَم (qalam)', means: 'pen', say: 'QA-lam' },
      { term: 'حِبْر (ḥibr)', means: 'ink', say: 'HIBR' },
      { term: 'خَطّ (khaṭṭ)', means: 'handwriting, calligraphy', say: 'KHATT' },
      { term: 'مِسْطَرَة (misṭara)', means: 'ruler', say: 'mis-TA-ra' },
      { term: 'بِطَاقَة (biṭāqa)', means: 'card', say: 'bi-TAA-qa' },
      { term: 'صُورَة (ṣūra)', means: 'a picture, a photo', say: 'SOO-ra' },
      { term: 'تَسْجِيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
    ],
    homework: {
      deed: 'Make twelve Arabic cards, a family page and a recording',
      how: '1. Write your twelve cards by hand: a guide line, the body of the word, then the dots, then the marks. Add the way to say it and the English small below. 2. Stick them on the right things with removable tape or sticky notes, and ask people you live with first. 3. Write your family page: six lines, true things only, no full names. 4. Record yourself saying all twelve words and six lines (about a minute). 5. Take photos of the room, the page and one card up close.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab102-15',
    title: 'Check and improve: proofreading your own Arabic',
    minutes: 12,
    goals: [
      'Proofread a piece of Arabic in three passes',
      'Ask a reader for corrections in a way that gets real answers',
      'Keep a mistake log and rewrite what needs fixing',
    ],
    steps: [
      {
        say: 'You have made the project. Now you make it right. Every professional checks their work, and the first reader of your Arabic is you.',
        board: {
          title: 'ARAB 102 · Checking',
          lines: [
            'Pass 1: the letters: shapes, joins, dots, ة',
            'Pass 2: the marks, ال, the endings',
            'Pass 3: the meaning: gender, order, true facts',
            'Then a real reader, then a log',
          ],
        },
      },
      { say: 'A fresh look helps. Leave the cards for a few hours, or a night, and check them again. Errors you could not see before often jump out.' },
      { say: 'Do the passes one at a time. Looking for everything at once means you see nothing. Each pass has one job and one list.' },
      { say: 'Pass one: letters. Go word by word from the right edge. Check each break after ا د ذ ر ز و, each dot, and the ة at the end of feminine words.' },
      { phrase: { text: 'صَحِيح', say: 'ṣaḥīḥ · sa-HEEH', means: 'correct' } },
      { phrase: { text: 'خَطَأ', say: 'khaṭaʾ · KHA-ṭaʾ', means: 'a mistake' } },
      { phrase: { text: 'جَيِّد', say: 'jayyid · JAY-yid', means: 'good' } },
      { phrase: { text: 'وَاضِح', say: 'wāḍiḥ · WAA-diḥ', means: 'clear' } },
      {
        say: 'Pass two: marks and endings. Is every ال sun or moon as it should be? Did ة turn into ت before an ending? Did the shadda stay on أُمِّي and جَدّ?',
        board: {
          title: 'Pass 2 checklist',
          lines: [
            'ال: sun or moon? Said right?',
            'ة → ت before “my”: جَدَّتِي',
            'Shadda kept: أُمِّي, جَدِّي, عَمِّي',
            'No ال with “my”: not الأبي',
          ],
        },
      },
      { speak: { text: 'هَذَا صَحِيح', say: 'hādhā ṣaḥīḥ · HAA-dhaa sa-HEEH', means: 'This is correct' } },
      { say: 'Pass three: meaning. Does هذا match a man and هذه a woman? Does the adjective agree? Is each line true about your real family?' },
      { speak: { text: 'الْخَطّ وَاضِح', say: 'al-khaṭṭ wāḍiḥ · al-KHATT WAA-diḥ', means: 'The handwriting is clear' } },
      { speak: { text: 'هَذَا خَطَأ', say: 'hādhā khaṭaʾ · HAA-dhaa KHA-ṭaʾ', means: 'This is a mistake' } },
      {
        say: 'Fix the cause, not only the card. If you wrote ه for ة twice, add “end of word: two dots?” to your checklist and look for it every time.',
        board: {
          title: 'From mistake to habit',
          lines: [
            'Mistake: مدرسه (no dots on the end)',
            'Fix: مدرسة',
            'New habit: check the end of every feminine word',
            'Write the habit on your checklist',
          ],
        },
      },
      { say: 'Then read every card aloud, covering the English. If you hesitate, the word is not yet yours. Mark it, and look it up again.' },
      {
        say: 'Ask a real reader. A teacher, a classmate or a native speaker. Ask something specific, and thank them. A vague “is it good?” gets only “yes.”',
        board: {
          title: 'How to ask for a check',
          lines: [
            '“Could you check these twelve words and six lines?”',
            '“Please mark anything that is wrong or unnatural.”',
            'Ask which are standard and which are local',
            'Say thank you: شُكْرًا',
          ],
        },
      },
      { say: 'Dialects again: a native speaker may give you a word you have not met, because home Arabic differs. Ask, and keep both, the standard and theirs.' },
      { say: 'Keep a mistake log: the card, what was wrong, the fix and why. In a week you will see the same two or three mistakes. Fixing those is progress.' },
      {
        check: {
          ask: 'Which method catches a missing dot best?',
          replies: ['Reading fast, once', 'Comparing letter by letter with a dictionary entry', 'Asking the translator app to rewrite it', 'Checking only the last word'],
          right: 1,
          why: 'Dots are tiny and easy to miss. A slow, letter-by-letter comparison with a trusted entry is how a careful reader finds them.',
        },
      },
      {
        lab: {
          title: 'The shopkeeper reads your cards',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim reads Arabic every day, and he has offered to read three of your practice cards and point out what is wrong.',
          steps: [
            {
              do: 'He reads your card: مدرسه',
              ask: 'He taps the last letter. What is wrong?',
              replies: ['It needs two dots: مدرسة', 'It needs a ال in front', 'Nothing: ه and ة are the same'],
              right: 0,
              why: 'The feminine ending is ة, a ه with two dots. Without them it is a different letter.',
            },
            {
              do: 'He reads your second: الْغُرْفَة كَبِير',
              ask: 'What is the fix?',
              replies: ['Add هُوَ in the middle', 'Make the adjective feminine: كَبِيرَة', 'Drop ال'],
              right: 1,
              why: 'غرفة is feminine, so the adjective takes ة: الغرفة كبيرة. This is the gender check of pass three.',
            },
            {
              do: 'He reads your third: هَذَا أُمِّي',
              ask: 'What is wrong?',
              replies: ['It needs هَذِهِ for a woman', 'The shadda is wrong', 'Nothing is wrong'],
              right: 0,
              why: 'Umm is a woman, so هَذِهِ أُمِّي. The marks were right, but هذا is for a man.',
            },
            { do: 'Thank him and fix the cards', see: 'You rewrite the three cards while he watches. He taps the new ones one by one and says “صَحِيح.” Then he slips a small bag of dates into your hand: “For the log-keeper.”' },
          ],
          record: 'Add the three mistakes to your mistake log: what, fix, and why.',
          after: 'A second reader finds what you cannot. Checking is not a sign you are weak: it is how good work is made.',
        },
      },
      {
        check: {
          ask: 'A native speaker corrects one of your words to a form you have not met. What do you do?',
          replies: ['Argue that your book is right', 'Ask whether it is the standard written form or the local way, and note both', 'Delete the word', 'Never ask a speaker again'],
          right: 1,
          why: 'Both can be right in different places. Asking which is which teaches you more than arguing, and you keep both in your log.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “correct.”', accept: ['صَحِيح', 'صحيح', 'sahih', 'saheeh', 'sahiih', 'ṣaḥīḥ'], hint: 'ṣa… (the soft ḥ in the middle)' } },
      { translate: { ask: 'Write in Arabic or romanization: “a mistake.”', accept: ['خَطَأ', 'خطأ', 'خطا', 'khata', 'khata’', 'khataʾ', 'khata2', 'khataa'], hint: 'kha… (starts with خ)' } },
      {
        listen: {
          text: 'هَذَا خَطَأ',
          ask: 'What did you hear?',
          replies: ['This is a mistake', 'This is correct', 'This is a ruler'],
          right: 0,
          why: 'Khaṭaʾ is a mistake and ṣaḥīḥ is correct. Hādhā means “this” for a masculine thing.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the three passes of proofreading, and what does each look for?',
          look: ['letters', 'marks', 'meaning', 'dots', 'gender'],
          model: 'Pass one looks at the letters: shapes, joins, dots, ة. Pass two looks at the marks, ال and the endings. Pass three checks the meaning: gender, agreement and whether it is true.',
        },
      },
      { say: 'Your homework is the check: three passes, one reader, a mistake log, and the fixes. Then the last lesson: showing it.' },
    ],
    recap: [
      'Proofread in three passes: letters and dots, then marks and endings, then meaning and gender.',
      'Read every card aloud with the English covered; if you hesitate, look the word up again.',
      'Ask a real reader a specific question, and thank them: شكرا.',
      'Keep a mistake log: what was wrong, the fix and why. Your repeat mistakes are your next lessons.',
    ],
    words: [
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct, true', say: 'sa-HEEH' },
      { term: 'خَطَأ (khaṭaʾ)', means: 'a mistake', say: 'KHA-ṭaʾ' },
      { term: 'مُرَاجَعَة (murājaʿa)', means: 'review, checking', say: 'mu-raa-JA-ʿa' },
      { term: 'تَصْحِيح (taṣḥīḥ)', means: 'correction', say: 'tas-HEEH' },
      { term: 'جَيِّد (jayyid)', means: 'good', say: 'JAY-yid' },
      { term: 'وَاضِح (wāḍiḥ)', means: 'clear', say: 'WAA-diḥ' },
      { term: 'كَلِمَة (kalima)', means: 'a word', say: 'ka-LI-ma' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
    ],
    homework: {
      deed: 'Proofread your project in three passes and get one reader’s check',
      how: '1. Do pass one on all twelve cards: letters, breaks, dots, ة. Then pass two on the marks, ال and endings. Then pass three on gender and meaning. 2. Read every card aloud with the English covered. 3. Ask a teacher, classmate or Arabic speaker to check the words and lines. Ask them specifically what is wrong. 4. Fix at least three mistakes and rewrite those cards. 5. Keep a mistake log: what, the fix, why. Photograph the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab102-16',
    title: 'Finish and show: portfolio, résumé and interview',
    minutes: 13,
    goals: [
      'Assemble the project into a clear, short piece you can show',
      'Describe your Arabic honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You made something real. Now you finish it and show it: a short package, an honest résumé line, and thirty seconds you can say.',
        board: {
          title: 'ARAB 102 · Finish and show',
          lines: [
            'Assemble: photo, page, recording, short write-up',
            'Name it on a résumé: honestly and exactly',
            'Say it in 30 seconds',
            'Choose what to learn next',
          ],
        },
      },
      {
        say: 'The package has four parts: a photo of the labeled room, the family page, the recording, and a paragraph on what you made and learned.',
        board: {
          title: 'Your portfolio piece',
          lines: [
            '1  Photo: the room with its twelve cards',
            '2  The family page (no full names or faces)',
            '3  The 60-second recording',
            '4  A paragraph: what, how checked, what next',
          ],
        },
      },
      { phrase: { text: 'مَشْرُوع', say: 'mashrūʿ · mash-ROOʿ', means: 'a project' } },
      { phrase: { text: 'صُورَة', say: 'ṣūra · SOO-ra', means: 'a picture, a photo' } },
      { say: 'Keep it private by default. Show the labels and the family page’s words, not full names or relatives’ faces, unless they have said yes.' },
      { speak: { text: 'هَذَا مَشْرُوعِي', say: 'hādhā mashrūʿī · HAA-dhaa mash-roo-ʿEE', means: 'This is my project' } },
      {
        say: 'Now the résumé. Be honest and specific. Languages: Arabic, beginner, Modern Standard. Projects: one line on what you made and how it was checked.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: Arabic (beginner, Modern Standard)',
            'Project: Labeled home and family page in Arabic',
            '12 cards, 6 family lines, proofread in 3 passes',
            'Checked against a dictionary and a reader',
          ],
        },
      },
      { phrase: { text: 'مَهَارَة', say: 'mahāra · ma-HAA-ra', means: 'a skill' } },
      { say: 'Do not write “fluent,” or “conversational,” unless you are. People may test you on the spot. “Beginner” and a real project are stronger than a claim.' },
      { say: 'A common scale is the CEFR, which calls a first level A1. If someone asks, you can say you are working at the beginner level, and show the project.' },
      { phrase: { text: 'سِيرَة ذَاتِيَّة', say: 'sīra dhātiyya · SEE-ra dhaa-TEE-ya', means: 'a CV, a résumé' } },
      {
        check: {
          ask: 'Which résumé line is honest and specific?',
          replies: ['Fluent in Arabic', 'Arabic (beginner): made a labeled home and family page, checked against a dictionary', 'Native-level Arabic reader', 'Speaks every dialect'],
          right: 1,
          why: 'It states the level, says what you did and how it was checked. The others claim more than a beginner can show.',
        },
      },
      {
        say: 'In an interview, tell it as a short story: what you set out to do, what you did, what went wrong, what you learned. Thirty seconds is plenty.',
        board: {
          title: 'Thirty seconds',
          lines: [
            'Goal: label my home and describe my family in Arabic',
            'Action: twelve cards, a family page, a recording',
            'Problem: I mixed up ة and ه; my log caught it',
            'Result: a project I can read aloud',
          ],
        },
      },
      { say: 'Then say one thing in Arabic: أَنَا طَالِب. هَذَا بَيْتِي. هَذِهِ أُسْرَتِي. Short, clear and true is a good thing to say.' },
      { speak: { text: 'أَنَا طَالِب', say: 'anā ṭālib · a-NAA TAA-lib', means: 'I am a student' } },
      { speak: { text: 'هَذِهِ أُسْرَتِي', say: 'hādhihi usratī · HAA-dhi-hi OOS-ra-tee', means: 'This is my family' } },
      {
        lab: {
          title: 'The show-and-tell at the desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin plays an interviewer who asks you about your Arabic project, and you choose how to answer.',
          steps: [
            {
              do: 'She asks: What Arabic can you do?',
              ask: 'Which answer is honest and strong?',
              replies: ['I am fluent', 'A beginner: I read joined script, write simple sentences, and made a project', 'I know some words'],
              right: 1,
              why: 'It states your level and shows proof. “Fluent” is not true, and “some words” sells you short.',
            },
            {
              do: 'She asks: What was hard?',
              ask: 'Which answer shows you learned something?',
              replies: ['Nothing was hard', 'The ة and ه mix-up; a mistake log and a reader helped me fix it', 'The app was bad'],
              right: 1,
              why: 'A specific problem and how you solved it shows how you learn. That is what interviewers listen for.',
            },
            { do: 'She asks you to say something in Arabic', see: 'You say “أَنَا طَالِب. هَذَا بَيْتِي.” Yasmin laughs with delight: “مُمْتَاز!” Excellent! She says she would hire anyone who can finish a thing like this.' },
            { do: 'Thank her', see: 'You say “شُكْرًا.” She says the best next step is more practice with real people, and you note it down in your notebook.' },
          ],
          record: 'Write your thirty-second story in three or four lines.',
          after: 'A project you finished, an honest level and a clear story: that is a strong thing to show anyone.',
        },
      },
      {
        say: 'What next? ARAB 103 is next: numbers and the digits, I want and I eat, the café and the market. Add five new labels a week to your home as you learn.',
        board: {
          title: 'What to do next',
          lines: [
            'ARAB 103: numbers, café and market, asking',
            'Add five labels a week; retire the ones you know',
            'Find a regular language partner, safely',
            'Re-read your mistake log every week',
          ],
        },
      },
      { say: 'Be ready for “what would you do differently?” A good answer is real: “I would check the dots first, and ask a reader sooner.”' },
      { say: 'Keep the cards up until the words feel like your own. When you stop thinking about them, take them down and make a new set.' },
      {
        check: {
          ask: 'You post your project online. Which part should stay out unless the people agree?',
          replies: ['The labeled objects', 'Relatives’ full names and faces', 'The recording of your own voice', 'The list of words'],
          right: 1,
          why: 'Other people’s names and faces are theirs. Show the words and the project, and keep identifying details out unless they agree.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “my project.”', accept: ['مَشْرُوعِي', 'مشروعي', 'mashrui', 'mashru3i', 'mashruui', 'mashrooi', 'mashrooee', 'mashruʿi'], hint: 'mashrūʿ + ī' } },
      { translate: { ask: 'Write in Arabic or romanization: “a picture.”', accept: ['صُورَة', 'صورة', 'صوره', 'sura', 'soora', 'surah', 'sooraa'], hint: 'ṣū… (starts with ص)' } },
      {
        listen: {
          text: 'مَشْرُوع',
          ask: 'Which word did you hear?',
          replies: ['A project', 'A skill', 'A picture'],
          right: 0,
          why: 'Mashrūʿ is a project. Mahāra is a skill and ṣūra is a picture.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the one-line résumé entry for your project, and your three next steps in Arabic.',
          example: 'Arabic (beginner): made a labeled home and family page. Next: ARAB 103, five labels a week, a partner.',
        },
      },
      { say: 'That is ARAB 102 and your first Arabic project. You can read joined script, mark vowels, build sentences, talk about family, and show it. Mabrouk!' },
    ],
    recap: [
      'Assemble a package: a photo of the labeled room, the family page, the recording and a short paragraph.',
      'On a résumé say your level honestly (beginner, Modern Standard) and name the project and how it was checked.',
      'In an interview tell it in thirty seconds: goal, action, problem, result, then one line in Arabic.',
      'Keep the cards up, add five labels a week, find a safe language partner and move on to ARAB 103.',
    ],
    words: [
      { term: 'مَشْرُوع (mashrūʿ)', means: 'a project', say: 'mash-ROOʿ' },
      { term: 'مَشْرُوعِي (mashrūʿī)', means: 'my project', say: 'mash-roo-ʿEE' },
      { term: 'مَهَارَة (mahāra)', means: 'a skill', say: 'ma-HAA-ra' },
      { term: 'عَمَل (ʿamal)', means: 'work', say: 'ʿA-mal' },
      { term: 'سِيرَة ذَاتِيَّة (sīra dhātiyya)', means: 'CV, résumé', say: 'SEE-ra dhaa-TEE-ya' },
      { term: 'تَسْجِيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
      { term: 'صُورَة (ṣūra)', means: 'a picture, a photo', say: 'SOO-ra' },
      { term: 'أُسْرَتِي (usratī)', means: 'my family', say: 'OOS-ra-tee' },
    ],
    homework: {
      deed: 'Finish and show your Arabic project, with an honest résumé line',
      how: '1. Assemble: a photo of the labeled room, the family page, the recording, and one paragraph on what you made, how you checked it and what you learned. 2. Write one résumé line for the project and one honest line for Languages. 3. Practice your thirty-second story aloud twice. 4. Show the project to one real person and say your story. 5. Write three next steps. Keep the package and the lines.',
      link: 'https://en.wikipedia.org/wiki/Arabic_alphabet',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which shape of the letter ب would you see at the END of a word, joined to the letter before it?',
    replies: ['بـ', 'ـب', 'ـبـ', 'ب'],
    right: 1,
    why: 'At the end, a letter joins only on its right: ـب. بـ is the start shape, ـبـ the middle shape, and ب stands alone.',
  },
  {
    ask: 'The word كتاب (book) is written in how many connected pieces, and why?',
    replies: ['One, because every letter joins', 'Four, one per letter', 'Three, because ك does not join', 'Two, because ا does not join forward'],
    right: 3,
    why: 'ك ت ا join, but alif never joins forward, so the ب starts a new piece: كتا | ب.',
  },
  {
    ask: 'Which mark is written BELOW a letter and gives the short vowel “i”?',
    replies: ['Fatḥa', 'Ḍamma', 'Kasra', 'Sukūn'],
    right: 2,
    why: 'The kasra sits below the letter: بِ is bi. The fatḥa (a) and ḍamma (u) sit above, and the sukūn means no vowel.',
  },
  {
    ask: 'What does the shadda tell you about the consonant it sits on?',
    replies: ['It is silent', 'It is a long vowel', 'It is said twice, held longer', 'It is a question'],
    right: 2,
    why: 'Shadda doubles the consonant: أُمّ is umm, with a held m. It does not lengthen a vowel or silence a letter.',
  },
  {
    ask: 'In which word is the l of ال actually pronounced?',
    replies: ['الْقَمَر (the moon)', 'الشَّمْس (the sun)', 'النُّور (the light)', 'الدَّرْس (the lesson)'],
    right: 0,
    why: 'ق is a moon letter: al-qamar. ش ن and د are sun letters, where the l melts: ash-shams, an-nūr, ad-dars.',
  },
  {
    ask: 'How do you say “I am a student” if you are a man?',
    replies: ['أَنَا طَالِب', 'أَنَا هُوَ طَالِب', 'هَذَا أَنَا طَالِب', 'أَنَا طَالِبَة'],
    right: 0,
    why: 'Arabic needs no “am”: anā ṭālib. The last would be a woman’s ṭāliba.',
  },
  {
    ask: 'Which sentence correctly says “this is a city”?',
    replies: ['هَذَا مَدِينَة', 'هَذَا الْمَدِينَة', 'هَذِهِ الْمَدِينَة', 'هَذِهِ مَدِينَة'],
    right: 3,
    why: 'Madīna is feminine (it ends in ة), so هذه. The ones with ال mean “this city,” which is a phrase, not “this is a city.”',
  },
  {
    ask: 'Which of these means “a big house,” a phrase and not a full sentence?',
    replies: ['الْبَيْت كَبِير', 'بَيْت كَبِير', 'هَذَا الْبَيْت كَبِير', 'الْبَيْت الْكَبِير'],
    right: 1,
    why: 'Noun and adjective, both without ال: “a big house.” الْبَيْت كَبِير is “the house is big,” and الْبَيْت الْكَبِير is “the big house.”',
  },
  {
    ask: 'How do you say “my sister”?',
    replies: ['أُخْتُكَ', 'أَخِي', 'أُمِّي', 'أُخْتِي'],
    right: 3,
    why: 'Ukht plus -ī: ukhtī. أَخِي is my brother, أُمِّي my mother, and أُخْتُكَ is your sister (to a man).',
  },
  {
    ask: 'مَدِينَة is “city.” Which form means “my city”?',
    replies: ['مَدِينَتِي', 'مَدِينَةِي', 'مَدِينَكَ', 'مَدِينِي'],
    right: 0,
    why: 'The ة turns into an open ت before an ending: مدينتي, madīnatī. We do not write ة before a suffix.',
  },
  {
    ask: 'How many separate pieces is the word باب (bāb, a door) written in?',
    replies: ['One piece', 'Three pieces', 'Two pieces: با | ب', 'Four pieces'],
    right: 2,
    why: 'ا never joins forward, so the second ب starts a new piece: با | ب. Two pieces.',
  },
  {
    ask: 'Which of these is a moon word, where the l of ال is actually said?',
    replies: ['الطَّاوِلَة (the table)', 'الْمِفْتَاح (the key)', 'النَّافِذَة (the window)', 'الشَّارِع (the street)'],
    right: 1,
    why: 'م is a moon letter: al-miftāḥ. ط ن and ش are sun letters, so the l melts: aṭ-ṭāwila, an-nāfidha, ash-shāriʿ.',
  },
  {
    ask: 'Which one means “The kitchen is clean” as a sentence?',
    replies: ['الْمَطْبَخ نَظِيف', 'الْمَطْبَخ النَّظِيف', 'الْمَطْبَخ نَظِيفَة', 'مَطْبَخ نَظِيف'],
    right: 0,
    why: 'ال on the noun and an adjective that agrees: masculine, no ة. The second is “the clean kitchen,” the third has a feminine adjective, the fourth is “a clean kitchen.”',
  },
  {
    ask: 'Room (غرفة) is feminine. Which says “the room is wide”?',
    replies: ['الْغُرْفَة وَاسِع', 'غُرْفَة الْوَاسِعَة', 'الْغُرْفَة هُوَ وَاسِعَة', 'الْغُرْفَة وَاسِعَة'],
    right: 3,
    why: 'Feminine noun with ال, and the adjective takes ة: الغرفة واسعة. No extra “is” word. The first is not feminine, the second a phrase, the third has an unneeded هو.',
  },
  {
    ask: 'What does خَالَتِي (khālatī) mean?',
    replies: ['My father’s sister', 'My grandmother', 'My mother’s sister', 'My sister'],
    right: 2,
    why: 'Khāla is a mother’s sister, and the ة turns into ت before “my.” A father’s sister is ʿamma, a grandmother is jadda.',
  },
  {
    ask: 'On a registration form, which Arabic label asks for your address?',
    replies: ['الْعُنْوَان', 'الْهَاتِف', 'التَّارِيخ', 'التَّوْقِيع'],
    right: 0,
    why: 'Al-ʿunwān is the address. Al-hātif is the phone, at-tārīkh the date and at-tawqīʿ the signature.',
  },
  {
    ask: 'A form from a day-first country says 05/06/2026. Which date is that?',
    replies: ['May 6, 2026', 'May 5, 2026', 'June 6, 2026', 'June 5, 2026'],
    right: 3,
    why: 'Day first means the fifth of June. A month-first reader would see May 6. Writing the month in words avoids the doubt.',
  },
  {
    ask: 'A visitor hands you a medical consent form and asks you to explain it. As a beginner, what is right?',
    replies: ['Explain it slowly in your best Arabic', 'Say you cannot, and find a staff member or an interpreter', 'Ask the visitor’s child to translate', 'Tell them to sign it anyway'],
    right: 1,
    why: 'Health and legal papers need a qualified interpreter. A beginner’s guess can cause harm, and a child should not be put in that role.',
  },
  {
    ask: 'Your project cards look right to you. What is the best next step?',
    replies: ['Stop: your own work cannot hold errors', 'Replace every word with a translator’s output', 'Show them to a reader of Arabic and ask what to fix', 'Delete the vowel marks'],
    right: 2,
    why: 'A second reader finds what you no longer see. Ask something specific, fix what they find and record it in a mistake log.',
  },
  {
    ask: 'Which résumé line is honest and specific about a beginner’s Arabic project?',
    replies: ['Arabic (beginner): made a labeled home and family page, checked against a dictionary', 'Fluent in Arabic', 'Native-level Arabic reader', 'Speaks all Arabic dialects'],
    right: 0,
    why: 'It states the level and the proof. The other lines claim more than a beginner can show, and a reader may test it on the spot.',
  },
];
