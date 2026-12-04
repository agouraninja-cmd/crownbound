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
];
