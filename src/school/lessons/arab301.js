// ARAB 301 — Reading Real Arabic. Professor Idris Zaytoun, the Majlis Room in the Jasmine
// Court. The seventh Arabic class, and the first on the page the way the world prints it:
// (1) what a printed word shows and what it leaves out (the short vowels, the shadda), the long
// vowels as clues, the root and the pattern (فاعل / مفعول / مفعل / مفعلة — the ARAB 201 root, now
// used to READ), the small words glued to a word (و ف ب ل ك ال, the endings ي ه ها نا هم, the ة
// that becomes ت before an ending) and context as the judge between two readings; (2) the broken
// plural (the common shapes, the feminine singular for a plural of things, the verb first and
// singular) and the dual ـان / ـين; (3) the verb patterns I, II, V and X, with a word on III,
// IV, VII and VIII, and the clue letters that stay visible (ت, است) when the shadda does not;
// (4) headlines, signs and menus, and a dictionary sorted by root (weak roots: قال, كان).
// Modern Standard Arabic as in ARAB 101–202: the case endings at the ends of words are left off
// in what is said (pausal form). Voweled text is shown where a word is TAUGHT or SPOKEN; the
// boards and the lab pages show it unvoweled, as printed, more and more as the class goes on.
// Romanization: ā ī ū long vowels, ḥ ṣ ḍ ṭ ẓ the throat and heavy letters, ʿ the ʿayn, ʾ the
// hamza. Avoided on purpose, so that no spoken sentence needs a linking vowel: a "she" verb
// or a verb ending in a vowel straight before an ال word, where it is written out in the
// romanization. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// What a learner may type in a translate step. The room's romanization is not one spelling
// (ʿ may be typed ʿ, 3, a or left out; a long vowel as one letter or two), so each answer is
// written once and spelled out here. In a template {a|b} gives a choice. Spaces, hyphens and
// apostrophes do not count in a romanized answer (answercheck.js), so they are not spelled out.
const SWAPS = { 'ʿ': ['ʿ', '3', 'a', ''], 'ʾ': ['ʾ', ''], 'ā': ['a', 'aa'], 'ī': ['i', 'ee', 'ii'], 'ū': ['u', 'oo', 'uu'] };
const choices = (t) => {
  const m = /\{([^{}]*)\}/.exec(t);
  return m ? m[1].split('|').flatMap((c) => choices(t.slice(0, m.index) + c + t.slice(m.index + m[0].length))) : [t];
};
const letters = (cs) => (cs.length === 0 ? [''] : (SWAPS[cs[0]] ?? [cs[0]]).flatMap((x) => letters(cs.slice(1)).map((r) => x + r)));
const roman = (...templates) => [...new Set(templates.flatMap(choices).flatMap((t) => letters([...t])))];
// the Arabic as a keyboard may give it: ة typed as ه, a hamzated alif typed bare, ى typed as ي
const LOOSE = [[/ة/g, 'ه'], [/[أإآ]/g, 'ا'], [/ى/g, 'ي']];
const arabic = (...texts) => [...new Set(texts.flatMap((t) => LOOSE.reduce((all, [from, to]) => all.flatMap((x) => [x, x.replace(from, to)]), [t])))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab301-1',
    title: 'Reading without vowel marks: roots, patterns, context',
    minutes: 14,
    goals: [
      'Say which letters a printed Arabic word shows and which it leaves out',
      'Peel off the small attached words, then find the root and the pattern',
      'Choose between two readings of the same letters by using context',
    ],
    steps: [
      {
        say: 'Welcome back. You can read Arabic with every vowel marked. Today you read it the way the world prints it: with most of them gone.',
        board: {
          title: 'ARAB 301 · Reading without vowels',
          lines: [
            'Printed: consonants, and the long vowels ا و ي',
            'Left out: fatha, kasra, damma, sukun, shadda',
            'The same letters can hide several words',
            'Your tools: roots, patterns and context',
          ],
        },
      },
      { say: 'The marks from ARAB 102 are kept for the Qur’an, children’s books and learners’ textbooks. Newspapers, signs, menus and novels leave them out.' },
      {
        say: 'Here is the problem. Take the marks off three different words and look at what is left.',
        board: {
          title: 'One skeleton, three words',
          lines: [
            'كَتَبَ   kataba — he wrote',
            'كُتُب   kutub — books',
            'كُتِبَ   kutiba — it was written',
            'Printed, all three look like this:   كتب',
          ],
        },
      },
      { say: 'A native reader is not confused. She knows the word, and the sentence tells her which one. English does it too: “bldg” is “building.”' },
      { phrase: { text: 'كَتَبَ الطَّالِب الدَّرْس', say: 'kataba ṭ-ṭālib ad-dars · KA-ta-ba t-TAA-lib ad-DARS', means: 'The student wrote the lesson' } },
      { say: 'In that sentence كتب opens the line, so it is a verb. In قرأت كتبا كثيرة, “I read many books,” the same letters follow a verb and name a thing.' },
      {
        say: 'The long vowels are almost always printed, so they are your best clues. Look for them first.',
        board: {
          title: 'The long vowels stay',
          lines: [
            'كاتب   kātib — writer (a long ā after the ك)',
            'كتاب   kitāb — book (a long ā after the ت)',
            'مكتوب   maktūb — written (a long ū)',
            'مكتب   maktab — office (no long vowel at all)',
          ],
        },
      },
      { say: 'Where the alif sits changes the word. كاتب is a writer, and كتاب is a book. Train your eye to catch the alif before the consonants.' },
      { phrase: { text: 'كَاتِب', say: 'kātib · KAA-tib', means: 'writer' } },
      { phrase: { text: 'كِتَاب', say: 'kitāb · ki-TAAB', means: 'book' } },
      { say: 'The machine behind it: you met the root in ARAB 201. A word is three consonants poured into a pattern, and the pattern tells the kind of word.' },
      {
        say: 'Grammarians use ف ع ل, the root of “to do,” as the stand-in for any root. Its letters mark where the three root letters go.',
        board: {
          title: 'Root ك ت ب (writing) in four patterns',
          lines: [
            'فاعل   fāʿil — the doer:   كاتب   writer',
            'مفعول   mafʿūl — the thing done:   مكتوب   written',
            'مفعل   mafʿal — a place:   مكتب   office',
            'مفعلة   mafʿala — a place of:   مكتبة   library',
            'ف ع ل stands for the three root letters, in order',
          ],
        },
      },
      { say: 'So the pattern is a clue. مفعول is something that has been done: مفتوح, opened; مطلوب, wanted; مكتوب, written. Learn it once, read many words.' },
      { phrase: { text: 'مَطْلُوب كَاتِب', say: 'maṭlūb kātib · maṭ-LOOB KAA-tib', means: 'Writer wanted (a sign in a shop door)' } },
      {
        check: {
          ask: 'Which of these three names a PLACE?',
          replies: ['مكتوب', 'مطبخ', 'كاتب'],
          right: 1,
          why: 'مطبخ is maṭbakh, a kitchen: the مـ pattern with no long vowel often names a place. مكتوب has a long ū (the thing done), and كاتب has a long ā (the doer).',
        },
      },
      {
        say: 'Next, the small words glued to the front and the back. Peel them off first, then look for the root.',
        board: {
          title: 'Peel first, then find the root',
          lines: [
            'Front: و and · ف so · ب with · ل for · ك like · ال the',
            'Back: ي my · ه his · ها her · نا our · هم their',
            'والكاتب   wa-l-kātib   and the writer',
            'The ة turns into ت before an ending:',
            'مكتبة → مكتبتها   maktabatuhā   her library',
          ],
        },
      },
      { say: 'Take والكاتب. Peel و, “and.” Peel ال, “the.” What is left is كاتب, the doer on ك ت ب. You read it: wa-l-kātib, “and the writer.”' },
      {
        solve: {
          title: 'Find the root',
          prompt: 'Peel the ال and the ending from المكتبات (al-maktabāt, “the libraries”). Type the three root letters, in Arabic or in Latin letters like k-t-b.',
          answer: 'كتب',
          accept: ['ktb', 'k-t-b', 'ك-ت-ب'],
          hints: [
            'ال is “the,” and ات is a plural ending. The ة of مكتبة falls away before it.',
            'After ال and ات are gone, مكتب is left. The م belongs to the pattern, not to the root.',
            'The three letters of “writing”: ك, then ت, then ب.',
          ],
          solution: 'ال is “the.” ات is a plural ending, and the ة of مكتبة falls away before it. That leaves مكتب: the م is the place pattern, so the root is ك ت ب, the root of writing.',
          after: 'That is the whole method: peel, find the root, name the pattern.',
        },
      },
      { say: 'Last, context. ذهب can be dhahaba, “he went,” or dhahab, “gold.” No vowel says which. The sentence does.' },
      {
        say: 'Three questions, in order. What is attached? What are the root and the pattern? What kind of word does this spot in the sentence need?',
        board: {
          title: 'The reading routine',
          lines: [
            '1. Peel the small words off the front and the back',
            '2. Find the root, then the pattern',
            '3. Ask: does this spot need a verb or a thing?',
            'ذهب الأستاذ إلى المكتب   a verb first: he went',
            'اشترى أبي ذهبا   after a verb, a thing: gold',
          ],
        },
      },
      { phrase: { text: 'ذَهَبَ الْأُسْتَاذ إِلَى الْمَكْتَب', say: 'dhahaba l-ustādh ilā l-maktab · DHA-ha-ba l-us-TAADH i-LAA l-MAK-tab', means: 'The professor went to the office' } },
      {
        check: {
          ask: 'The page says ذهب الأستاذ إلى المكتب. What is the first word?',
          replies: ['Gold', 'He went', 'A place'],
          right: 1,
          why: 'A sentence that opens with a bare word and then the subject, الأستاذ, opens with a verb: dhahaba, “he went.” “Gold” would be a thing after a verb, as in اشترى أبي ذهبا.',
        },
      },
      {
        lab: {
          title: 'Reading the front page',
          at: 2,
          intro: 'Come to the newsstand. Samir has a front page with every vowel mark stripped, just as it is sold. Read it with him.',
          steps: [
            { do: 'Take the front page from Samir', see: 'No marks anywhere. Samir taps the page: “Never read letter by letter. Find the long vowels, then the root, then ask what the sentence needs.”' },
            {
              do: 'Read the headline',
              ask: 'It says كتب الأستاذ كتبا كثيرة. What does the second word, كتبا, mean?',
              replies: ['Books', 'He wrote', 'A writer'],
              right: 0,
              why: 'The first كتب opens the line, so it is the verb: he wrote. The second follows the subject and is a thing: kutuban, “books.” The ـا ending and كثيرة, “many,” confirm it.',
            },
            {
              do: 'Read a sign on the shop door',
              ask: 'The sign says مطلوب كاتب. What is it?',
              replies: ['A book was written', 'The office is open', 'A writer is wanted'],
              right: 2,
              why: 'مطلوب has the pattern mafʿūl, the thing done: “wanted.” كاتب has a long ā after the ك, so it is the doer: a writer.',
            },
            { do: 'Read the headline aloud, slowly', see: 'You say it: kataba l-ustādh kutuban kathīra. Samir nods. “You read a whole line,” he says, “and not one vowel was printed.”' },
          ],
          record: 'Copy one headline from an Arabic news site and write its roots and patterns beside it.',
          after: 'That is how every reader of Arabic reads: roots, patterns, a glance at the sentence. Now you do too.',
        },
      },
      { speak: { text: 'كَتَبَ الطَّالِب الدَّرْس', say: 'kataba ṭ-ṭālib ad-dars · KA-ta-ba t-TAA-lib ad-DARS', means: 'The student wrote the lesson' } },
      { speak: { text: 'الْمَكْتَبَة مَفْتُوحَة', say: 'al-maktaba maftūḥa · al-MAK-ta-ba maf-TOO-ha', means: 'The library is open' } },
      { speak: { text: 'ذَهَبَ الْأُسْتَاذ إِلَى الْمَكْتَب', say: 'dhahaba l-ustādh ilā l-maktab · DHA-ha-ba l-us-TAADH i-LAA l-MAK-tab', means: 'The professor went to the office' } },
      { translate: { ask: 'Write in Arabic or romanization: “The library is open.”', accept: [...arabic('المكتبة مفتوحة'), ...roman('{a|}l-maktaba maftūḥa')], hint: 'the library, then the “thing done” of ف ت ح' } },
      { translate: { ask: 'Write in Arabic or romanization: “I wrote a book.”', accept: [...arabic('كتبت كتابا', 'كتبت كتاب'), ...roman('katabtu kitāb{an|}')], hint: 'the “I” past of ك ت ب, then book' } },
      {
        listen: {
          text: 'الْكَاتِب فِي الْمَكْتَب',
          ask: 'Where is the writer?',
          replies: ['In the office', 'In the library', 'At the market'],
          right: 0,
          why: 'Maktab, with no ة, is an office. Maktaba, with the ة, is a library. One small ending changes the place.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you read كتب when the page shows no vowels at all?',
          look: ['root', 'pattern', 'context', 'long vowels', 'peel'],
          model: 'First peel off the small attached words. Then find the root and the pattern, watching the long vowels. If the letters still allow two words, the sentence decides: a verb often opens it, and a thing follows.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the plurals that break. Many words change their whole shape when there is more than one. Good work today.' },
    ],
    recap: [
      'Printed Arabic shows consonants and long vowels. Short vowels and the shadda are usually left out, so one skeleton can hide several words.',
      'Peel the small attached words (و ف ب ل ك ال and the endings), then find the root and the pattern.',
      'A pattern tells the kind of word: فاعل the doer, مفعول the thing done, مفعل and مفعلة a place.',
      'When the letters allow two words, context decides: a verb often opens the sentence, and a thing follows it.',
    ],
    words: [
      { term: 'كَاتِب (kātib)', means: 'writer', say: 'KAA-tib' },
      { term: 'كِتَاب (kitāb)', means: 'book', say: 'ki-TAAB' },
      { term: 'مَكْتَب (maktab)', means: 'office, desk', say: 'MAK-tab' },
      { term: 'مَكْتَبَة (maktaba)', means: 'library, bookshop', say: 'MAK-ta-ba' },
      { term: 'مَكْتُوب (maktūb)', means: 'written', say: 'mak-TOOB' },
      { term: 'مَطْلُوب (maṭlūb)', means: 'wanted, required', say: 'maṭ-LOOB' },
      { term: 'مَفْتُوح (maftūḥ)', means: 'open', say: 'maf-TOOH' },
      { term: 'مَطْبَخ (maṭbakh)', means: 'kitchen', say: 'MAṬ-bakh' },
      { term: 'جَذْر (jadhr)', means: 'root', say: 'JADHR' },
      { term: 'وَزْن (wazn)', means: 'pattern (also: weight)', say: 'WAZN' },
      { term: 'ذَهَبَ / ذَهَب (dhahaba / dhahab)', means: 'he went / gold', say: 'DHA-ha-ba / DHA-hab' },
    ],
    homework: {
      deed: 'Decode ten headlines from an Arabic news site',
      how: 'Open BBC Arabic or Al Jazeera Arabic. Pick ten headlines. For each, circle the long vowels, peel the small words, and write the root of one word. Guess the meaning, then check it.',
      link: 'https://www.bbc.com/arabic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab301-2',
    title: 'Plurals that break: كتاب → كتب, and the dual ـان',
    minutes: 14,
    goals: [
      'Recognize broken plurals and match them to their singulars',
      'Make a describing word agree with the plural of things',
      'Make and read the dual: ـان and ـين',
    ],
    steps: [
      {
        say: 'Today, plurals. You know the sound ones, like سيارات, “cars,” where an ending is added. Many words do more: the whole inside changes shape.',
        board: {
          title: 'ARAB 301 · Plurals',
          lines: [
            'Sound plural: an ending is added   سيارة → سيارات',
            'Broken plural: the inside changes   كتاب → كتب',
            'Dual: exactly two   كتاب → كتابان',
            'Learn each plural together with its word',
          ],
        },
      },
      { say: 'Compare كتاب and كتب. The long ā is gone and the vowels changed. The word was “broken” and rebuilt: جمع تكسير, the grammarians’ “plural of breaking.”' },
      {
        say: 'A few plural shapes are very common, and they repeat. Meet five. You will not predict them all, but you will start to recognize them.',
        board: {
          title: 'Common broken plurals',
          lines: [
            'كتاب → كتب   kitāb → kutub   books',
            'مكتب → مكاتب   maktab → makātib   offices',
            'بيت → بيوت   bayt → buyūt   houses',
            'قلم → أقلام   qalam → aqlām   pens',
            'رجل → رجال   rajul → rijāl   men',
          ],
        },
      },
      { say: 'Notice مكتب becomes مكاتب. A place noun like مكتب or مدرسة gets a long ā after its first root letter: مدرسة → مدارس, مطعم → مطاعم.' },
      { phrase: { text: 'فِي الْمَكْتَبَة كُتُب كَثِيرَة', say: 'fī l-maktaba kutub kathīra · fee l-MAK-ta-ba KU-tub ka-THEE-ra', means: 'There are many books in the library' } },
      { say: 'In print, a broken plural looks like a brand-new word. Ask two things: is it the same root, and is it a different pattern? Then you can guess.' },
      {
        say: 'Here is the surprise for English speakers. The plural of THINGS usually acts like one feminine thing. The describing word is singular and feminine.',
        board: {
          title: 'Plural things = feminine singular',
          lines: [
            'الكتب جديدة   the books are new',
            'المدارس مفتوحة   the schools are open',
            'But people: الطلاب الجدد   the new students',
            'Things: she.   People: they.',
          ],
        },
      },
      { say: 'A verb that comes first stays singular, too. وصلت الكتب is “the books arrived,” literally “she arrived.” وصل الطلاب is “the students arrived.”' },
      { phrase: { text: 'الْمَدَارِس مَفْتُوحَة', say: 'al-madāris maftūḥa · al-ma-DAA-ris maf-TOO-ha', means: 'The schools are open' } },
      {
        check: {
          ask: 'Which word is a broken plural?',
          replies: ['كاتبون (writers)', 'مدارس (schools)', 'مكتبتان (two libraries)'],
          right: 1,
          why: 'مدارس is madāris: the singular madrasa changed its pattern to mafāʿil. كاتبون just adds an ending, a sound plural, and مكتبتان is the dual.',
        },
      },
      {
        say: 'Now the dual. Arabic has a form just for two. Add ـان. A word ending in ة changes the ة to ت first.',
        board: {
          title: 'The dual: exactly two',
          lines: [
            'كتاب → كتابان   kitāb → kitābān   two books',
            'مكتبة → مكتبتان   maktaba → maktabatān   two libraries',
            'After a preposition or as an object: ـين',
            'قرأت كتابين   I read two books',
            'في المكتبة كتابان   In the library are two books',
          ],
        },
      },
      { say: 'Do not put a number in front of it. كتابان already means “two books.” In speech, most people say ـين everywhere, so you will hear both.' },
      { say: 'Some things come in twos by nature, so their duals are everyday words: عينان, two eyes; يدان, two hands; الوالدان, “the two parents.”' },
      { say: 'From three to ten, the thing counted is a plural: ثلاثة كتب, “three books”; خمسة أيام, “five days.” Past ten, a singular comes back.' },
      { phrase: { text: 'عِنْدِي كِتَابَان', say: 'ʿindī kitābān · ʿin-DEE ki-TAA-bān', means: 'I have two books' } },
      { phrase: { text: 'عِنْدِي ثَلَاثَة كُتُب', say: 'ʿindī thalātha kutub · ʿin-DEE tha-LAA-tha KU-tub', means: 'I have three books' } },
      {
        check: {
          ask: 'Which one correctly says “the new books”?',
          replies: ['الكتب الجديد', 'الكتب الجديدان', 'الكتب الجديدة'],
          right: 2,
          why: 'Books are things, so the plural acts as one feminine thing: the describing word is feminine singular, جديدة. الجديد is masculine, and الجديدان is a dual.',
        },
      },
      {
        check: {
          ask: 'A sign on the door says مدرستان. How many schools?',
          replies: ['One', 'Two', 'Many'],
          right: 1,
          why: 'The ـان ending on a ت (from مدرسة) is the dual: exactly two. A broken plural, مدارس, would mean “schools.”',
        },
      },
      {
        lab: {
          title: 'The tray of cards',
          at: 0,
          intro: 'Come to the demonstration table. I have a tray of cards: a singular on the front, its plural on the back. Guess before you turn.',
          steps: [
            { do: 'Turn the card كتاب', see: 'The back says كتب. Same three root letters; the ا is gone and the vowels changed to u-u. That is a broken plural, the pattern fuʿul.' },
            {
              do: 'Guess the plural of مدرسة',
              ask: 'Which is the plural of مدرسة (school)? Think of مكتب → مكاتب.',
              replies: ['مدارس', 'مدرستان', 'مدرسون'],
              right: 0,
              why: 'A place noun gets a long ā after its first root letter: madāris. مدرستان is the dual, two schools, and مدرسون is mudarrisūn, “teachers.”',
            },
            {
              do: 'Turn the card بيت',
              ask: 'The back has a word for “houses,” many of them. Which one?',
              replies: ['بيتان', 'بيوت', 'بيتي'],
              right: 1,
              why: 'بيوت is buyūt, the broken plural. بيتان is the dual, two houses, and بيتي is “my house.”',
            },
            {
              do: 'Count two pens on the tray',
              ask: 'Which word names exactly those two pens?',
              replies: ['قلم', 'أقلام', 'قلمان'],
              right: 2,
              why: 'قلمان is qalamān, the dual: exactly two. قلم is one pen, and أقلام is aqlām, three or more pens.',
            },
            {
              do: 'Read the last card',
              ask: 'Which is right for “three days”?',
              replies: ['ثلاثة أيام', 'ثلاثة يوم', 'ثلاثة يومان'],
              right: 0,
              why: 'After a number from three to ten the thing counted is a plural: أيام, ayyām. A singular or a dual does not follow it.',
            },
          ],
          record: 'Write five nouns from your desk. Beside each, write its plural, and its dual if you can.',
          after: 'You are sorting words by shape. A reader does exactly this, a hundred times a page.',
        },
      },
      { speak: { text: 'الْمَدَارِس مَفْتُوحَة', say: 'al-madāris maftūḥa · al-ma-DAA-ris maf-TOO-ha', means: 'The schools are open' } },
      { speak: { text: 'عِنْدِي كِتَابَان', say: 'ʿindī kitābān · ʿin-DEE ki-TAA-bān', means: 'I have two books' } },
      { speak: { text: 'فِي الْمَكْتَبَة كُتُب كَثِيرَة', say: 'fī l-maktaba kutub kathīra · fee l-MAK-ta-ba KU-tub ka-THEE-ra', means: 'There are many books in the library' } },
      { translate: { ask: 'Write in Arabic or romanization: “I have two books.”', accept: [...arabic('عندي كتابان', 'عندي كتابين'), ...roman('ʿindī kitābān', 'ʿindī kitābayn')], hint: 'ʿindī + the dual of book' } },
      { translate: { ask: 'Write in Arabic or romanization: “The schools are open.”', accept: [...arabic('المدارس مفتوحة'), ...roman('al-madāris maftūḥa')], hint: 'the plural of things, then a feminine “open”' } },
      {
        listen: {
          text: 'عِنْدِي ثَلَاثَة كُتُب',
          ask: 'How many books does she have?',
          replies: ['Two', 'Three', 'Ten'],
          right: 1,
          why: 'ثلاثة is “three,” and the thing counted, كتب, is the broken plural. For exactly two she would have said كتابان.',
        },
      },
      {
        listen: {
          text: 'عِنْدِي بَيْتَان',
          ask: 'How many houses does she have?',
          replies: ['One', 'Several', 'Two'],
          right: 2,
          why: 'بيتان, baytān, is the dual: exactly two. The broken plural, بيوت, buyūt, would be “houses,” several of them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a plural “broken,” and how does a describing word match the plural of things?',
          look: ['inside', 'pattern', 'feminine', 'singular', 'things'],
          model: 'A broken plural changes the inside of the word, its pattern, instead of adding an ending. The plural of things counts as one feminine thing, so the describing word is feminine singular: الكتب جديدة.',
        },
      },
      { pause: PAUSE },
      { say: 'Dictionaries give the plural beside the word, marked ج for جمع. Learn them as a pair, كتاب and كتب. A broken plural is part of the word.' },
      { say: 'Next time: verbs. One root can be poured into several verb patterns, and each pattern adds a meaning. Good work today.' },
    ],
    recap: [
      'A broken plural changes the inside of the word: كتاب → كتب, مكتب → مكاتب. Learn each plural with its word.',
      'The plural of things is feminine singular to a describing word: الكتب جديدة. The plural of people takes a plural: الطلاب الجدد.',
      'The dual means exactly two: ـان as the subject, ـين after a preposition or as the object. A ة becomes ت first.',
      'From three to ten the thing counted is a plural, often a broken one: ثلاثة كتب. Dictionaries mark the plural ج.',
    ],
    words: [
      { term: 'كُتُب (kutub)', means: 'books', say: 'KU-tub' },
      { term: 'مَكَاتِب (makātib)', means: 'offices', say: 'ma-KAA-tib' },
      { term: 'مَدَارِس (madāris)', means: 'schools', say: 'ma-DAA-ris' },
      { term: 'بُيُوت (buyūt)', means: 'houses', say: 'bu-YOOT' },
      { term: 'أَقْلَام (aqlām)', means: 'pens', say: 'aq-LAAM' },
      { term: 'رِجَال (rijāl)', means: 'men', say: 'ri-JAAL' },
      { term: 'طُلَّاب (ṭullāb)', means: 'students', say: 'ṭul-LAAB' },
      { term: 'أَيَّام (ayyām)', means: 'days', say: 'ay-YAAM' },
      { term: 'كِتَابَان (kitābān)', means: 'two books', say: 'ki-TAA-bān' },
      { term: 'جَمْع (jamʿ)', means: 'plural; a gathering', say: 'JAMʿ' },
      { term: 'مُثَنَّى (muthannā)', means: 'the dual', say: 'mu-than-NAA' },
    ],
    homework: {
      deed: 'Find ten broken plurals and sort them by pattern',
      how: 'Take an Arabic article or children’s story. Write ten broken plurals you find. For each, write the singular (a dictionary entry gives it), the root, and whether it looks like كتب, مكاتب, بيوت, أقلام or رجال.',
      link: 'https://en.wiktionary.org/wiki/%D9%83%D8%AA%D8%A7%D8%A8',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab301-3',
    title: 'Verb patterns: درس / درّس, علم / تعلّم / استعلم',
    minutes: 14,
    goals: [
      'Tell Forms I, II, V and X apart by their shapes and their meanings',
      'Spot the clue letters ت and است, which stay visible without vowels',
      'Use what follows a verb to choose between readings of the same letters',
    ],
    steps: [
      {
        say: 'Nouns change shape, and so do verbs. One root can be poured into up to ten verb patterns, each with its own meaning. Today, four of them.',
        board: {
          title: 'ARAB 301 · Verb patterns',
          lines: [
            'Root ع ل م (knowing) in four patterns:',
            'I   عَلِمَ   ʿalima — he knew',
            'II   عَلَّمَ   ʿallama — he taught',
            'V   تَعَلَّمَ   taʿallama — he learned',
            'X   اِسْتَعْلَمَ   istaʿlama — he inquired',
          ],
        },
      },
      { say: 'Grammarians number the patterns I to X. Form I is the plain verb, the one a dictionary gives first. The others add a meaning to it.' },
      {
        say: 'Form II doubles the middle letter with a shadda: فَعَّلَ. It usually means to cause something, or to do it intensely.',
        board: {
          title: 'Form II: فَعَّلَ — cause it',
          lines: [
            'دَرَسَ darasa — he studied   (I)',
            'دَرَّسَ darrasa — he taught   (II): made study',
            'عَلِمَ ʿalima — he knew   (I)',
            'عَلَّمَ ʿallama — he taught   (II): made know',
            'فَرِحَ fariḥa, glad → فَرَّحَ farraḥa, made glad',
          ],
        },
      },
      { say: 'See the problem? The shadda is the only difference, and it is not printed. درس and درّس look the same on the page. Only context can save you.' },
      { say: 'The clue is what follows. Studying takes a thing: درس الطالب الدرس. Teaching takes a person: درّس الأستاذ الطلاب, “the professor taught the students.”' },
      { phrase: { text: 'دَرَّسَ الْأُسْتَاذ الطُّلَّاب', say: 'darrasa l-ustādh aṭ-ṭullāb · DAR-ra-sa l-us-TAADH aṭ-ṭul-LAAB', means: 'The professor taught the students' } },
      {
        say: 'Form V puts تَ in front of Form II: تَفَعَّلَ. It is “II done to yourself.” ʿallama, taught, becomes taʿallama, learned: teaching yourself.',
        board: {
          title: 'Form V: تَفَعَّلَ — do it to yourself',
          lines: [
            'عَلَّمَ ʿallama — he taught',
            'تَعَلَّمَ taʿallama — he learned',
            'كَلَّمَ kallama — he spoke to someone',
            'تَكَلَّمَ takallama — he spoke',
            'In print:  علم → تعلم   (the ت shows)',
          ],
        },
      },
      { say: 'Good news: that ت stays on the page. The present is يتعلم, a يـ and then a تـ. يت at the front points to Form V (or its cousin, Form VI).' },
      { phrase: { text: 'أَنَا أَتَعَلَّم الْعَرَبِيَّة', say: 'anā ataʿallam al-ʿarabiyya · a-NAA a-ta-ʿAL-lam al-ʿa-ra-BEE-ya', means: 'I am learning Arabic' } },
      {
        say: 'Form X begins with اِسْتَـ: اِسْتَفْعَلَ. It means to ask for, to look for, or to put to use.',
        board: {
          title: 'Form X: اِسْتَفْعَلَ — ask for, put to use',
          lines: [
            'عَلِمَ knew → اِسْتَعْلَمَ istaʿlama — inquired',
            'عَمِلَ worked → اِسْتَعْمَلَ istaʿmala — used',
            'خَدَمَ served → اِسْتَخْدَمَ istakhdama — used, hired',
            'In print:  استعلم   استعمل   استخدم   (است shows)',
            'Present:  يستعمل = يـ + ست + root  (the alif drops)',
          ],
        },
      },
      { say: 'Watch the pairs: worked, عمل, and used, استعمل; served, خدم, and used, استخدم. Form X often means something is put to work, or asked to work.' },
      { phrase: { text: 'اِسْتَعْمَلْتُ الْقَامُوس', say: 'istaʿmaltu l-qāmūs · is-taʿ-MAL-tu l-qaa-MOOS', means: 'I used the dictionary' } },
      { phrase: { text: 'اِسْتَخْدَمَ الطُّلَّاب الْقَامُوس', say: 'istakhdama ṭ-ṭullāb al-qāmūs · is-takh-DA-ma ṭ-ṭul-LAAB al-qaa-MOOS', means: 'The students used the dictionary' } },
      {
        check: {
          ask: 'Which verb means “he learned”?',
          replies: ['عَلَّمَ', 'اِسْتَعْلَمَ', 'تَعَلَّمَ'],
          right: 2,
          why: 'تَعَلَّمَ is Form V, taʿallama: “taught himself,” so “learned.” عَلَّمَ is Form II, “taught,” and اِسْتَعْلَمَ is Form X, “inquired.”',
        },
      },
      {
        say: 'There are six more forms, and they follow the same logic. You will meet them as they come. Here are four worth knowing by sight.',
        board: {
          title: 'Four more, by sight',
          lines: [
            'III   كَاتَبَ kātaba — wrote to, corresponded with',
            'IV   أَخْرَجَ akhraja — took out  (kharaja: went out)',
            'VII   اِنْفَتَحَ infataḥa — opened (by itself)',
            'VIII   اِجْتَمَعَ ijtamaʿa — met, gathered',
            'Same root, same idea, a new shade of meaning',
          ],
        },
      },
      { say: 'Without marks, many forms look alike. يعلم can be “he knows,” “he teaches” or “he informs.” Check the front letters, then check what follows.' },
      { say: 'Little words after the verb help too. استعلم is followed by عن, “about”: استعلم عن السعر, “he asked about the price.” تعلم takes its thing directly.' },
      {
        check: {
          ask: 'The page says استخدم الطلاب القاموس. Which meaning fits best?',
          replies: ['The students taught the dictionary', 'The students served the dictionary', 'The students used the dictionary'],
          right: 2,
          why: 'The است in front marks Form X, and خدم is “serve,” so istakhdama is “used.” A dictionary can be used. Nobody teaches or serves one.',
        },
      },
      {
        check: {
          ask: 'فَرِحَ means “he was glad.” What should فَرَّحَ mean?',
          replies: ['He asked to be glad', 'He was glad again', 'He made someone glad'],
          right: 2,
          why: 'Form II is the cause pattern: farraḥa, “made glad.” “Asked to be glad” would be a Form X idea. The shadda never means that.',
        },
      },
      {
        lab: {
          title: 'Umm Khalil’s notes',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil keeps notes by the tray, with no marks at all. Read them, and tell me which verb it is.',
          steps: [
            {
              do: 'Read her first note',
              ask: 'It says ابني يتعلم العربية. What does the يت at the front tell you?',
              replies: ['Form V: he is learning', 'Form I: he knows', 'Form X: he is asking'],
              right: 0,
              why: 'يتعلم is يـ and then تـ: Form V, yataʿallam. “My son is learning Arabic.” A Form I verb has no extra ت.',
            },
            {
              do: 'Read her second note',
              ask: 'It says المعلمة تعلم الأولاد القراءة. What does تعلم mean here?',
              replies: ['She learns', 'She knows', 'She teaches'],
              right: 2,
              why: 'Two objects follow: people, الأولاد, and a thing, القراءة. That is Form II, tuʿallim: she teaches the children reading. “Learns” would be تتعلم.',
            },
            {
              do: 'Read her third note',
              ask: 'It says الضيف يستعلم عن الطريق. What does the guest do?',
              replies: ['He builds the road', 'He asks about the road', 'He knows the road'],
              right: 1,
              why: 'يستعلم shows ست right after the يـ: Form X. And عن, “about,” follows: he asks about the road.',
            },
            { do: 'Take the small cup she hands you', see: 'She says: اِسْتَعْمِلْ الْفِنْجَان الصَّغِير. “Use the small cup.” The same root as عمل, work: the cup is put to work.' },
          ],
          record: 'Write one sentence each with a Form I, a Form II and a Form V verb from one root, and say how they differ.',
          after: 'Three notes, three forms, and no marks anywhere. You read the front letters and what follows.',
        },
      },
      { speak: { text: 'دَرَّسَ الْأُسْتَاذ الطُّلَّاب', say: 'darrasa l-ustādh aṭ-ṭullāb · DAR-ra-sa l-us-TAADH aṭ-ṭul-LAAB', means: 'The professor taught the students' } },
      { speak: { text: 'أَنَا أَتَعَلَّم الْعَرَبِيَّة', say: 'anā ataʿallam al-ʿarabiyya · a-NAA a-ta-ʿAL-lam al-ʿa-ra-BEE-ya', means: 'I am learning Arabic' } },
      { speak: { text: 'اِسْتَعْمَلْتُ الْقَامُوس', say: 'istaʿmaltu l-qāmūs · is-taʿ-MAL-tu l-qaa-MOOS', means: 'I used the dictionary' } },
      { translate: { ask: 'Write in Arabic or romanization: “I am learning Arabic.”', accept: [...arabic('أنا أتعلم العربية', 'أتعلم العربية', 'أنا أتعلم اللغة العربية', 'أتعلم اللغة العربية'), ...roman('{anā |}ataʿallam al-ʿarabiyya', '{anā |}ataʿallam al-lugha l-ʿarabiyya')], hint: 'the Form V present of ʿ-l-m, then Arabic' } },
      { translate: { ask: 'Write in Arabic or romanization: “I used the dictionary.”', accept: [...arabic('استعملت القاموس', 'استخدمت القاموس'), ...roman('istaʿmaltu {a|}l-qāmūs', 'istakhdamtu {a|}l-qāmūs')], hint: 'Form X of ʿ-m-l, “I” form' } },
      {
        listen: {
          text: 'تَعَلَّمْتُ الْعَرَبِيَّة',
          ask: 'What did she do?',
          replies: ['She learned Arabic', 'She taught Arabic', 'She wrote Arabic'],
          right: 0,
          why: 'تَعَلَّمْتُ is Form V, taʿallamtu: “I learned.” To say “I taught” she would have used Form II, عَلَّمْتُ.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell يعلم, “he knows,” from يعلّم, “he teaches,” when no marks are printed?',
          look: ['context', 'object', 'person', 'thing', 'shadda'],
          model: 'They look identical, because the shadda is not printed. So the sentence decides: a thing after the verb points to “knows,” a person after the verb, or a person and then a thing, points to “teaches.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you put it all to work on the real thing: headlines, signs, menus, and the dictionary that lists every word by root. Good work today.' },
    ],
    recap: [
      'Form I is the plain verb. Form II (فعّل) usually causes it: دَرَسَ studied, دَرَّسَ taught.',
      'Form V (تفعّل) is II done to yourself: تَعَلَّمَ, learned. Form X (استفعل) is ask for or put to use: اِسْتَعْلَمَ, اِسْتَخْدَمَ.',
      'The ت of Form V and the است of Form X (ست after the يـ) are printed. The shadda of Form II is not, so Forms I and II look alike.',
      'When forms look alike, read what follows: a thing, a person, or a preposition like عن tells you the form.',
    ],
    words: [
      { term: 'دَرَسَ (darasa)', means: 'he studied', say: 'DA-ra-sa' },
      { term: 'دَرَّسَ (darrasa)', means: 'he taught', say: 'DAR-ra-sa' },
      { term: 'عَلِمَ (ʿalima)', means: 'he knew', say: 'ʿA-li-ma' },
      { term: 'عَلَّمَ (ʿallama)', means: 'he taught', say: 'ʿAL-la-ma' },
      { term: 'تَعَلَّمَ (taʿallama)', means: 'he learned', say: 'ta-ʿAL-la-ma' },
      { term: 'اِسْتَعْلَمَ (istaʿlama)', means: 'he inquired', say: 'is-taʿ-LA-ma' },
      { term: 'اِسْتَعْمَلَ (istaʿmala)', means: 'he used', say: 'is-taʿ-MA-la' },
      { term: 'اِسْتَخْدَمَ (istakhdama)', means: 'he used, employed', say: 'is-takh-DA-ma' },
      { term: 'فَرَّحَ (farraḥa)', means: 'he made glad', say: 'FAR-ra-ḥa' },
      { term: 'مُعَلِّم (muʿallim)', means: 'teacher', say: 'mu-ʿAL-lim' },
      { term: 'قَامُوس (qāmūs)', means: 'dictionary', say: 'qaa-MOOS' },
      { term: 'فِعْل (fiʿl)', means: 'verb; deed', say: 'FIʿL' },
    ],
    homework: {
      deed: 'Find five verbs with ت or است and name their forms',
      how: 'In a news article or a story, find five verbs that start with ت or است (or يت, يست). Write each one’s root, say which form it is, guess its meaning, then check a dictionary.',
      link: 'https://en.wiktionary.org/wiki/%D8%B9%D9%84%D9%85',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab301-4',
    title: 'Headlines, signs, menus, and a dictionary sorted by root',
    minutes: 14,
    goals: [
      'Read a headline the way a newspaper writes it',
      'Read common signs and menu words from their roots',
      'Look up a word you cannot read in a dictionary sorted by root',
    ],
    steps: [
      {
        say: 'You have the tools. Today you point them at the real thing: headlines, signs, menus, and then the dictionary that makes it all learnable.',
        board: {
          title: 'ARAB 301 · The real thing',
          lines: [
            'Headlines: short, often nouns, often the present tense',
            'Signs: مدخل  مخرج  ممنوع  مفتوح  مغلق',
            'Menus: pattern words — مشروبات, مقبلات',
            'Dictionary: find the root, then the word under it',
          ],
        },
      },
      { say: 'Headlines are shorthand. Two habits: a noun of action instead of a sentence, and the present tense for what has just happened.' },
      {
        say: 'Look at the first. It has no verb at all. Opening of the book fair, tomorrow. افتتاح is the noun of action of افتتح, “he opened.”',
        board: {
          title: 'Reading a headline',
          lines: [
            'افتتاح معرض الكتاب غدا',
            '  Opening of the book fair tomorrow',
            'المكتبة الوطنية تفتح أبوابها للزوار',
            '  The National Library opens its doors to visitors',
            'ارتفاع درجات الحرارة   Rising temperatures',
          ],
        },
      },
      { say: 'Read the second slowly. تفتح is a present verb, she opens, because المكتبة is feminine. أبوابها is أبواب, a broken plural, plus ها: its doors.' },
      { say: 'And للزوار is ل plus الزوار, “the visitors,” another broken plural. See how the last three lessons work together on one line of print.' },
      { phrase: { text: 'الْمَكْتَبَة الْوَطَنِيَّة تَفْتَح أَبْوَابَهَا', say: 'al-maktaba l-waṭaniyya taftaḥ abwābahā · al-MAK-ta-ba l-wa-ṭa-NEE-ya TAF-taḥ ab-waa-BA-haa', means: 'The national library opens its doors' } },
      { say: 'Numbers are printed as digits. Egypt, the Levant and the Gulf often print ٢٠, and the Maghreb prints 20. Many websites use either, so read both.' },
      {
        say: 'Signs are almost always pattern words, so the roots you know read them for you.',
        board: {
          title: 'Signs are pattern words',
          lines: [
            'مدخل   madkhal — entrance   (root د خ ل, enter)',
            'مخرج   makhraj — exit   (root خ ر ج, go out)',
            'مفتوح / مغلق   open / closed',
            'ممنوع   mamnūʿ — forbidden   ممنوع الدخول   No entry',
            'ادفع push · اسحب pull · للبيع for sale · للإيجار for rent',
          ],
        },
      },
      { say: 'Take ممنوع الدخول, “no entry.” الدخول is the noun for entering, from the same root as مدخل. The sign forbids the act. ممنوع التدخين is “no smoking.”' },
      { phrase: { text: 'مَمْنُوع الدُّخُول', say: 'mamnūʿ ad-dukhūl · mam-NOOʿ ad-du-KHOOL', means: 'No entry' } },
      { phrase: { text: 'الْمَكْتَب مُغْلَق الْيَوْم', say: 'al-maktab mughlaq al-yawm · al-MAK-tab mugh-LAQ al-YAWM', means: 'The office is closed today' } },
      {
        check: {
          ask: 'A door has two signs: مدخل on one side, مخرج on the other. Which is the way OUT?',
          replies: ['مخرج', 'مدخل', 'Neither: both are entrances'],
          right: 0,
          why: 'Both are place nouns. مخرج is makhraj, from خ ر ج, “go out”: the exit. مدخل is madkhal, from د خ ل, “enter”: the entrance.',
        },
      },
      {
        say: 'Menus. The pattern words are everywhere: مشروبات, “things drunk,” and مأكولات, “things eaten.” Under them, the dishes.',
        board: {
          title: 'A menu, read by roots',
          lines: [
            'مشروبات   mashrūbāt — drinks   (root ش ر ب)',
            'مأكولات   maʾkūlāt — foods   (root أ ك ل)',
            'مقبلات   muqabbilāt — starters',
            'الطبق الرئيسي   the main dish · الحلويات   desserts',
            'شاي · قهوة · عصير · سلطة · شوربة · دجاج · سمك · أرز',
          ],
        },
      },
      { say: 'Prices come with a currency, like ٢٥ ريال. To ask for the bill, say الحساب, من فضلك. In some places the invoice word, الفاتورة, is used.' },
      { phrase: { text: 'قَهْوَة وَعَصِير مِنْ فَضْلِك', say: 'qahwa wa-ʿaṣīr min faḍlik · QAH-wa wa-ʿa-SEER min FAD-lik', means: 'Coffee and juice, please' } },
      {
        solve: {
          title: 'Which root do you look under?',
          prompt: 'You meet the word يستخدمون (yastakhdimūn, “they use”) and want its dictionary entry. Peel the يـ, the ون and the ست. Type the three root letters.',
          answer: 'خدم',
          accept: ['khdm', 'kh-d-m', 'خ-د-م'],
          hints: [
            'Peel the يـ at the front, and the ون at the back (the “they” ending).',
            'Then peel ست: it is the Form X marker (the alif of است drops after يـ), not part of the root.',
            'Three letters remain: خ, then د, then م. It is the root of “serve.”',
          ],
          solution: 'يـ marks the present, ون is the “they” ending, and ست is the Form X marker. What is left is خ د م, the root of “serve.” Under خدم you will find خدم, خدمة and استخدم.',
          after: 'Now you can walk into any dictionary. The entry is under the root.',
        },
      },
      {
        say: 'The dictionary. Many Arabic dictionaries, and Hans Wehr’s classic English one, are sorted by root. You look up the root, never the word.',
        board: {
          title: 'Looking a word up',
          lines: [
            '1. Peel the small words, the endings and the pattern',
            '2. Find the three root letters',
            '3. Go to the root, in alphabet order: ب ت ث ... د ... ع ... ك',
            '4. Under it: Form I, then II, III... then the nouns',
            'Plurals come with the word, marked ج: كتاب ج كتب',
          ],
        },
      },
      { say: 'Watch for weak letters. قال is not ق ا ل: its middle letter is a hidden و, so look under ق و ل. And كان, “was,” is under ك و ن.' },
      {
        check: {
          ask: 'You want to look up قال, “he said.” Under which root?',
          replies: ['ق ا ل', 'ق ل ل', 'ق و ل'],
          right: 2,
          why: 'The alif in قال stands for a hidden و, so the root is ق و ل. ق ل ل is a real root, but of another word: قلّ, “be few.”',
        },
      },
      {
        check: {
          ask: 'Which list of roots is in dictionary order?',
          replies: ['ك ت ب, د ر س, ع ل م', 'د ر س, ع ل م, ك ت ب', 'ع ل م, د ر س, ك ت ب'],
          right: 1,
          why: 'The first letters go د, then ع, then ك in the alphabet. So دَرَسَ comes before عَلِمَ, and عَلِمَ before كَتَبَ.',
        },
      },
      {
        lab: {
          title: 'Samir’s paper, sign and dictionary',
          at: 2,
          intro: 'Come to the newsstand. Samir has today’s paper, a sign he copied, and a worn dictionary under the counter. Read all three.',
          steps: [
            {
              do: 'Read the headline',
              ask: 'It says افتتاح معرض الكتاب غدا. What is the news?',
              replies: ['The book fair closed yesterday', 'A writer is wanted tomorrow', 'The book fair opens tomorrow'],
              right: 2,
              why: 'افتتاح is “opening,” معرض الكتاب is “the book fair,” and غدا is “tomorrow.” A headline can have no verb.',
            },
            {
              do: 'Read the sign Samir copied',
              ask: 'It says للإيجار. Peel the ل: what does the sign offer?',
              replies: ['Something for sale', 'Something for rent', 'Something forbidden'],
              right: 1,
              why: 'ل is “for,” and إيجار is “renting.” “For sale” is للبيع, and “forbidden” is ممنوع.',
            },
            {
              do: 'Open the dictionary with him',
              ask: 'You want to look up المكاتب. Under which root?',
              replies: ['ك ت ب', 'م ك ت', 'ا ل م'],
              right: 0,
              why: 'Peel ال, and the م is the place pattern, so مكاتب is the plural of مكتب, root ك ت ب. A root is never ال or م.',
            },
            { do: 'Read the whole entry', see: 'Under ك ت ب: the verb كتب, Form III كاتب, then كتاب, كاتب, مكتب, مكتبة. The whole family sits on one page, and now you can read every member.' },
          ],
          record: 'Pick three Arabic words you cannot read yet, look them up by root online, and write the root, the pattern and the meaning.',
          after: 'Peel, root, pattern, context. You can open any Arabic page now and have a way in. That is reading.',
        },
      },
      { speak: { text: 'مَمْنُوع الدُّخُول', say: 'mamnūʿ ad-dukhūl · mam-NOOʿ ad-du-KHOOL', means: 'No entry' } },
      { speak: { text: 'الْمَكْتَبَة الْوَطَنِيَّة تَفْتَح أَبْوَابَهَا', say: 'al-maktaba l-waṭaniyya taftaḥ abwābahā · al-MAK-ta-ba l-wa-ṭa-NEE-ya TAF-taḥ ab-waa-BA-haa', means: 'The national library opens its doors' } },
      { speak: { text: 'قَهْوَة وَعَصِير مِنْ فَضْلِك', say: 'qahwa wa-ʿaṣīr min faḍlik · QAH-wa wa-ʿa-SEER min FAD-lik', means: 'Coffee and juice, please' } },
      { translate: { ask: 'Write in Arabic or romanization: “No smoking.”', accept: [...arabic('ممنوع التدخين', 'التدخين ممنوع', 'يمنع التدخين'), ...roman('mamnūʿ {a|}t-tadkhīn', 'mamnūʿ al-tadkhīn', '{a|}t-tadkhīn mamnūʿ', 'yumnaʿ {a|}t-tadkhīn')], hint: 'mamnūʿ + the noun for smoking, with ال' } },
      { translate: { ask: 'Write in Arabic or romanization: “The office is closed.”', accept: [...arabic('المكتب مغلق', 'المكتب مقفل'), ...roman('al-maktab mughlaq', 'al-maktab muqfal')], hint: 'the office, then “closed”' } },
      {
        listen: {
          text: 'مَمْنُوع الدُّخُول',
          ask: 'What does the sign say?',
          replies: ['No entry', 'Entrance', 'Open now'],
          right: 0,
          why: 'مَمْنُوع is “forbidden,” and الدُّخُول is “entering.” An entrance sign would say مَدْخَل.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you look up a word you cannot read, in a dictionary sorted by root?',
          look: ['root', 'peel', 'pattern', 'alphabet', 'plural'],
          model: 'Peel the small words, the endings and the pattern letters to find the three root letters. Look up that root in alphabet order. The word is listed under it, with its forms and plurals.',
        },
      },
      { pause: PAUSE },
      { say: 'That is ARAB 301. Next is ARAB 302: how Arabic is really spoken, which is not quite how it is written. Come ready to drink coffee.' },
    ],
    recap: [
      'Headlines are shorthand: nouns of action instead of sentences, the present tense for what just happened, and digits for numbers.',
      'Signs and menus are pattern words: مدخل and مخرج are places, ممنوع and مغلق are things done, مشروبات are things drunk.',
      'Arabic dictionaries are sorted by root. Peel the word, find the three letters, look under them.',
      'A hidden و or ي shows as an alif in the middle: قال is under ق و ل, and كان under ك و ن.',
    ],
    words: [
      { term: 'مَدْخَل (madkhal)', means: 'entrance', say: 'MAD-khal' },
      { term: 'مَخْرَج (makhraj)', means: 'exit', say: 'MAKH-raj' },
      { term: 'مَمْنُوع (mamnūʿ)', means: 'forbidden', say: 'mam-NOOʿ' },
      { term: 'مُغْلَق (mughlaq)', means: 'closed', say: 'mugh-LAQ' },
      { term: 'عُنْوَان (ʿunwān)', means: 'headline, title, address', say: 'ʿun-WAAN' },
      { term: 'خَبَر (khabar)', means: 'a piece of news', say: 'KHA-bar' },
      { term: 'مَشْرُوبَات (mashrūbāt)', means: 'drinks', say: 'mash-roo-BAAT' },
      { term: 'مَأْكُولَات (maʾkūlāt)', means: 'foods', say: 'maʾ-koo-LAAT' },
      { term: 'مُقَبِّلَات (muqabbilāt)', means: 'starters', say: 'mu-qab-bi-LAAT' },
      { term: 'الْحِسَاب (al-ḥisāb)', means: 'the bill', say: 'al-hi-SAAB' },
      { term: 'مُعْجَم (muʿjam)', means: 'dictionary, lexicon', say: 'MUʿ-jam' },
    ],
    homework: {
      deed: 'Read a headline, a sign and a menu, with a dictionary',
      how: 'Read one front-page headline from an Arabic news site, find or photograph one sign, and look up an Arabic restaurant’s menu online. Write the roots and meanings of each, then look up three words by root in an online dictionary.',
      link: 'https://www.aljazeera.net',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which statement about printed Arabic is true?',
    replies: [
      'Every short vowel is printed above the letters',
      'The consonants and long vowels are printed, and short vowels are usually left out',
      'Only the long vowels are left out',
      'Printed Arabic is read letter by letter, with no need for context',
    ],
    right: 1,
    why: 'News, signs and menus print consonants and the long vowels ا و ي, and usually leave out the short vowels and the shadda. Context and word patterns fill in the rest.',
  },
  {
    ask: 'You see وللكاتب on a page. After you peel off the small attached words, which root is left?',
    replies: ['و ل ك', 'ل ك ت', 'ك ا ت', 'ك ت ب'],
    right: 3,
    why: 'Peel و (“and”), ل (“for”) and ال (“the”). That leaves كاتب, the doer on the root ك ت ب, “write.”',
  },
  {
    ask: 'مطعم names a place to eat, and مكتوب means written. Which clue tells the two patterns apart?',
    replies: [
      'The long ū in مكتوب, the thing done; مطعم has no long vowel',
      'The first letter م, which only مطعم has',
      'The last letter, which only مكتوب has',
      'There is no clue, so only the sentence helps',
    ],
    right: 0,
    why: 'Both begin with م, but مفعول, the thing done, has a printed long ū. مفعل, a place, has no long vowel. The pattern is visible even with no marks.',
  },
  {
    ask: 'The page says اشترت أمي ذهبا. What does ذهبا mean here?',
    replies: ['She went', 'A place', 'A person', 'Gold'],
    right: 3,
    why: 'The sentence already has a verb, اشترت, “she bought.” After a verb and its subject, ذهبا is a thing bought: dhahaban, “gold.”',
  },
  {
    ask: 'Which is the broken plural of مكتب (office)?',
    replies: ['مكتبان', 'مكتبات', 'مكاتب', 'مكتبون'],
    right: 2,
    why: 'A place noun gets a long ā after its first root letter: maktab → makātib. مكتبان is the dual, and مكتبات is the plural of مكتبة, library.',
  },
  {
    ask: 'How do you say “the new schools are open”?',
    replies: ['المدارس الجديدة مفتوحة', 'المدارس الجدد مفتوحون', 'المدارس الجديدان مفتوحان', 'المدارس جديد مفتوح'],
    right: 0,
    why: 'Schools are things, so their plural acts as one feminine thing: both describing words are feminine singular, الجديدة and مفتوحة.',
  },
  {
    ask: 'Which word means exactly “two houses,” as in “I read about two houses”?',
    replies: ['بيوت', 'بيتي', 'بيتين', 'بيت'],
    right: 2,
    why: 'The dual ends in ـين after a preposition or as an object: baytayn. بيوت is the broken plural, بيتي is “my house,” and بيت is one house.',
  },
  {
    ask: 'The shadda of Form II is not printed. So how does the page show يُدَرِّس, “he teaches,” compared with يَدْرُس, “he studies”?',
    replies: ['Both print يدرس, so the object that follows decides', 'يتدرس, with an extra ت', 'يستدرس, with ست', 'يدرّس, since the shadda is always printed'],
    right: 0,
    why: 'Forms I and II look alike in print, because the shadda is missing. A person after the verb points to “teaches.” A ت or است in front would mean Form V or X.',
  },
  {
    ask: 'The page says استخدمت الشركة مهندسا جديدا. What did the company do?',
    replies: ['Served an engineer', 'Taught an engineer', 'Hired a new engineer', 'Wrote to an engineer'],
    right: 2,
    why: 'است marks Form X, and the root is خدم, “serve.” Istakhdama means “used, employed,” so a company that استخدمت a person hired him.',
  },
  {
    ask: 'A headline says افتتاح المكتبة الجديدة غدا. How is it written, and what does it say?',
    replies: [
      'With a verb in the past: the library opened yesterday',
      'As a noun of action, with no verb: the opening of the new library tomorrow',
      'As a question: will the library open tomorrow?',
      'As a command: open the library tomorrow',
    ],
    right: 1,
    why: 'Headlines often use a noun of action, افتتاح, “opening,” in place of a sentence. غدا means “tomorrow,” so the news is still to come.',
  },
];
