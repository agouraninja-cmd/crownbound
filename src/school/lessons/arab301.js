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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab301-5',
    title: 'Practice: peeling a stacked word down to its root',
    minutes: 13,
    goals: [
      'Peel a word that carries four or five attached pieces',
      'Avoid the four traps that give a wrong root',
      'Check a root and a pattern against a dictionary before trusting them',
    ],
    steps: [
      {
        say: 'Welcome to unit 2: practice. In unit 1 you learned the moves. Now you use them on harder words until your eye does them without thinking.',
        board: {
          title: 'ARAB 301 · Practice: the routine',
          lines: [
            '1. Peel the small words, front and back',
            '2. Find the root: three letters',
            '3. Name the pattern',
            '4. Guess the meaning, then check it',
            'Slow and sure beats fast and wrong',
          ],
        },
      },
      { say: 'Real words stack. One printed word can carry four or five pieces. Take وبمكتبتهم and read it from both ends toward the middle.' },
      {
        say: 'Front pieces first, then the back. What is left in the middle is the word itself.',
        board: {
          title: 'Peeling وبمكتبتهم',
          lines: [
            'و + ب + مكتبت + هم',
            'wa — and · bi — in · maktabat — library · hum — their',
            'The ة turns into ت before an ending',
            'Root ك ت ب · pattern مفعلة (a place)',
            'Meaning: and in their library',
          ],
        },
      },
      { phrase: { text: 'وَفِي مَكْتَبَتِهِمْ كُتُب كَثِيرَة', say: 'wa-fī maktabatihim kutub kathīra · wa-FEE mak-ta-ba-ti-HIM KU-tub ka-THEE-ra', means: 'And in their library there are many books' } },
      { say: 'Now four traps that catch careful readers. Learn their faces and you will rarely fall into them.' },
      {
        say: 'Here they are. You will meet each one in this lesson, and again in every real text you read.',
        board: {
          title: 'Four traps',
          lines: [
            '1  ت can be root or ending: كتب, كتبت',
            '2  ة becomes ت inside a word: مكتبة → مكتبتهم',
            '3  ل + ال shrinks to لل: للمعلمين',
            '4  A hidden و or ي shows as an alif: مقالة ← ق و ل',
            'The م of مفعل is the pattern, not the root',
          ],
        },
      },
      { say: 'Trap three first. When ل meets ال, the alif of ال vanishes and you get لل. So وللمعلمين is و, then ل, then ال, then معلمين.' },
      {
        solve: {
          title: 'Peel a four-piece word',
          prompt: 'Peel the و, the ل, the ال and the ين from وللمعلمين (“and for the teachers”). The م of معلم belongs to the pattern. Type the three root letters.',
          answer: 'علم',
          accept: ['ع ل م', 'ع-ل-م', 'ʿlm', 'ʿ-l-m', '3lm', '3-l-m'],
          hints: [
            'The pieces are و “and,” ل “for,” ال “the.” The ين at the end is a plural ending.',
            'What is left is معلم. It is the Form II doer pattern, مفعّل, with a م in front.',
            'Take off the م and three letters stay: ع, then ل, then م. It is the root of knowing.',
          ],
          solution: 'و “and” + ل “for” + ال “the” + معلمين “teachers.” The ين is an ending, and the م is the pattern. The root is ع ل م, “know,” so a معلم is one who makes others know.',
          after: 'Four pieces peeled and one root left. That is the move.',
        },
      },
      {
        check: {
          ask: 'In وكتبتها, what is the ت that stands before the ها?',
          replies: ['A root letter', 'The “I” ending of the past tense', 'A plural ending'],
          right: 1,
          why: 'The root is ك ت ب, so the first ت is a root letter. After the ب, the ت means “I”: katabtu. Then ها is “it” or “her.” So: and I wrote it.',
        },
      },
      { say: 'Trap four is the sneaky one. مقالة, “article,” has an alif in the middle, but its root is ق و ل, “say.” An article is a thing said.' },
      {
        solve: {
          title: 'Find the hidden letter',
          prompt: 'The word is ومقالاتهم (“and their articles”). Peel و, the ات ending and هم. Remember trap four: the alif hides a letter. Type the root.',
          answer: 'قول',
          accept: ['ق و ل', 'ق-و-ل', 'qwl', 'q-w-l'],
          hints: [
            'Peel و at the front, then هم and ات at the back. That leaves مقالة.',
            'The م is the pattern. The middle alif is not a root letter: it stands in for a hidden و.',
            'The letters are ق, then و, then ل: the root of “say.”',
          ],
          solution: 'و “and” + مقال + ات “plural” + هم “their.” The م is the pattern and the alif hides a و, so the root is ق و ل. The dictionary lists مقالة under ق و ل, next to قال, “he said.”',
          after: 'A hidden و, found. Now you will not look for مقالة under ا or م.',
        },
      },
      { say: 'With the root in hand, name the pattern. It gives you the kind of word, and the kind of word is half of the meaning.' },
      {
        say: 'Here are the shapes you will meet most. Say the doer, the thing done, the place and the teacher-shape out loud.',
        board: {
          title: 'Patterns that carry meaning',
          lines: [
            'فاعل the doer: كاتب writer · عامل worker · طالب student',
            'مفعول the thing done: مكتوب written · مفتوح open',
            'مفعل a place: مكتب office · معمل factory, lab',
            'مفعّل the one who makes it so: معلم teacher',
            'The shadda of مفعّل is not printed: معلم = muʿallim',
          ],
        },
      },
      { phrase: { text: 'الْمُعَلِّم فِي الْمَعْمَل', say: 'al-muʿallim fī l-maʿmal · al-mu-ʿAL-lim fee l-MAʿ-mal', means: 'The teacher is in the lab' } },
      {
        check: {
          ask: 'The words عامل and معمل share the root ع م ل. Which one names a PLACE?',
          replies: ['عامل', 'معمل', 'Both do'],
          right: 1,
          why: 'معمل is maʿmal, a factory or a lab: the مفعل place pattern. عامل has a long ā after the first letter: the doer, a worker.',
        },
      },
      { say: 'Last, check. Guess from the root and the pattern, then look the word up. If your root shows nothing in the dictionary, you peeled wrong.' },
      { say: 'A red flag: your root has more than three letters, or the dictionary has no entry under it. At this level almost every root has three. Peel again.' },
      {
        lab: {
          title: 'Samir’s card of stacked words',
          at: 2,
          intro: 'Come to the newsstand. Samir has a card of stacked words, copied from signs and notices. Peel each one, then check yourself with him.',
          steps: [
            { do: 'Take the card from Samir', see: 'Three words in a row, no marks. “Peel, root, pattern,” says Samir. “Then, and only then, a guess.”' },
            {
              do: 'Peel the first word: وبالمدرسة',
              ask: 'What is the root?',
              replies: ['د ر س', 'م د ر', 'ب د ر'],
              right: 0,
              why: 'و “and,” ب “in,” ال “the,” then مدرسة: the م is the place pattern, and the ة is an ending. The root is د ر س, “study.”',
            },
            {
              do: 'Peel the second word: للمكتبات',
              ask: 'What does it mean?',
              replies: ['For the libraries', 'Like the library', 'From the offices'],
              right: 0,
              why: 'ل “for,” ال “the,” and مكتبات, the plural of مكتبة, a library. The ل and ال joined as لل.',
            },
            {
              do: 'Read the third word: ومعلمون',
              ask: 'Which is the best reading?',
              replies: ['And teachers', 'And I knew', 'And a lab'],
              right: 0,
              why: 'و “and,” then معلمون: the teacher shape مفعّل with the plural ون. Not a verb: there is no ت or other ending for “I knew.”',
            },
            { do: 'Check all three in the dictionary with Samir', see: 'Under د ر س, ع ل م and ك ت ب his worn pages agree with every root. “Now you trust it,” he says, and takes the card back.' },
          ],
          record: 'Copy one long Arabic word from a sign or page and write its pieces, its root and its pattern.',
          after: 'Peeled and checked. A word that looked like a wall is now four small pieces.',
        },
      },
      { speak: { text: 'وَفِي مَكْتَبَتِهِمْ كُتُب كَثِيرَة', say: 'wa-fī maktabatihim kutub kathīra · wa-FEE mak-ta-ba-ti-HIM KU-tub ka-THEE-ra', means: 'And in their library there are many books' } },
      { speak: { text: 'الْمُعَلِّم فِي الْمَعْمَل', say: 'al-muʿallim fī l-maʿmal · al-mu-ʿAL-lim fee l-MAʿ-mal', means: 'The teacher is in the lab' } },
      { speak: { text: 'الْمَدْرَسَة مَفْتُوحَة', say: 'al-madrasa maftūḥa · al-MAD-ra-sa maf-TOO-ha', means: 'The school is open' } },
      { phrase: { text: 'لِلْمُعَلِّمِين مَقَالَات كَثِيرَة', say: 'lil-muʿallimīn maqālāt kathīra · lil-mu-ʿal-li-MEEN ma-qaa-LAAT ka-THEE-ra', means: 'The teachers have many articles' } },
      { phrase: { text: 'كَتَبْتُهَا فِي الْمَدْرَسَة', say: 'katabtuhā fī l-madrasa · ka-tab-TU-haa fee l-MAD-ra-sa', means: 'I wrote it at school' } },
      { translate: { ask: 'Write in Arabic or romanization: “And in their library.”', accept: [...arabic('وفي مكتبتهم', 'وبمكتبتهم'), ...roman('wa-fī maktabatihim', 'wa-bi-maktabatihim')], hint: 'و, “in,” the library with its ت, then “their”' } },
      { translate: { ask: 'Write in Arabic or romanization: “The teachers are in the lab.”', accept: [...arabic('المعلمون في المعمل', 'المعلمين في المعمل'), ...roman('{a|}l-muʿallimūn fī {a|}l-maʿmal')], hint: 'the teachers with ون, then “in the lab”' } },
      {
        listen: {
          text: 'الْمُعَلِّمُون فِي الْمَعْمَل',
          ask: 'Who is in the lab?',
          replies: ['The teachers', 'The workers', 'The students'],
          right: 0,
          why: 'معلمون is the teacher shape مفعّل with the plural ون. Workers would be عمال, and students طلاب.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you find the root of a word that has several small words stuck to it?',
          look: ['peel', 'root', 'pattern', 'ال', 'check'],
          model: 'Peel the attached words one at a time, front and back, remembering that ل and ال join as لل and that ة turns into ت. Then separate the pattern letters, watch for a hidden و, and check the root in a dictionary.',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Next time we take plurals and the dual out of the exercise book and put them inside real sentences.' },
    ],
    recap: [
      'Peel from both ends: و ف ب ل ك and ال in front, pronoun endings behind, then name what is left.',
      'Four traps: ت as root or ending, ة turning into ت, ل + ال shrinking to لل, and an alif that hides a و.',
      'The pattern names the kind of word: فاعل the doer, مفعول the thing done, مفعل a place, مفعّل the one who makes it so.',
      'Always check: guess from root and pattern, then confirm in a dictionary. A root with no entry means you peeled wrong.',
    ],
    words: [
      { term: 'مُعَلِّم (muʿallim)', means: 'teacher', say: 'mu-ʿAL-lim' },
      { term: 'مَدْرَسَة (madrasa)', means: 'school', say: 'MAD-ra-sa' },
      { term: 'مَعْمَل (maʿmal)', means: 'lab, factory', say: 'MAʿ-mal' },
      { term: 'مَقَالَة (maqāla)', means: 'article, essay', say: 'ma-QAA-la' },
      { term: 'عَامِل (ʿāmil)', means: 'worker', say: 'ʿAA-mil' },
      { term: 'طَالِب (ṭālib)', means: 'student', say: 'ṬAA-lib' },
      { term: 'كَلِمَة (kalima)', means: 'word', say: 'KA-li-ma' },
      { term: 'صَحِيفَة (ṣaḥīfa)', means: 'newspaper', say: 'sa-HEE-fa' },
      { term: 'قَارِئ (qāriʾ)', means: 'reader', say: 'QAA-riʾ' },
      { term: 'لَاعِب (lāʿib)', means: 'player', say: 'LAA-ʿib' },
    ],
    homework: {
      deed: 'Peel ten stacked Arabic words to their roots and check them',
      how: '1. Open an Arabic news page and copy ten words that carry attached pieces (و, ب, ل, ال or an ending). 2. On paper or in a spreadsheet, write each word in a row. 3. In separate columns write the pieces you peeled, the root, the pattern and your guess at the meaning. 4. Check every root and meaning in an online dictionary and mark each one right or fixed. Keep the sheet.',
      link: 'https://en.wiktionary.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab301-6',
    title: 'Practice: plurals and duals inside real sentences',
    minutes: 13,
    goals: [
      'Spot a broken plural in a sentence and match it to its singular',
      'Read a dual correctly, even when its ن has dropped away',
      'Read numbers and the nouns they count, including the gender flip',
    ],
    steps: [
      {
        say: 'Today the plurals leave the exercise book. Real sentences mix plurals, duals and numbers, and the page does not warn you.',
        board: {
          title: 'ARAB 301 · Plurals at work',
          lines: [
            '1. Is this word a plural? A singular?',
            '2. Find its singular, then its root',
            '3. Things in the plural: she (feminine singular)',
            '4. Two of something: dual, ـان or ـين',
            '5. Three to ten: a plural. Past ten: a singular',
          ],
        },
      },
      { say: 'Start with the shapes. A broken plural is a new word on the same root, so you learn to recognize the shape. Here are more common ones.' },
      {
        say: 'Say each pair aloud. The singular is on the left, the plural on the right.',
        board: {
          title: 'More broken plurals',
          lines: [
            'باب → أبواب   door → doors',
            'يوم → أيام   day → days',
            'صحيفة → صحف   newspaper → newspapers',
            'سؤال → أسئلة   question → questions',
            'مدينة → مدن   city → cities',
          ],
        },
      },
      { say: 'Read a sentence the way a native reader does. Take وصلت الصحف الجديدة إلى المكاتب. Four words, and each one tells you something.' },
      {
        say: 'The verb comes first, so it is singular. Then a plural of things, so the describing word is feminine singular.',
        board: {
          title: 'وصلت الصحف الجديدة إلى المكاتب',
          lines: [
            'وصلت   arrived: a verb first, so singular, “she”',
            'الصحف   the newspapers: the plural of صحيفة',
            'الجديدة   new: feminine singular, for a plural of things',
            'إلى المكاتب   to the offices: the plural of مكتب',
            'The new newspapers arrived at the offices',
          ],
        },
      },
      { phrase: { text: 'الْكُتُب الْجَدِيدَة عَلَى الطَّاوِلَة', say: 'al-kutub al-jadīda ʿalā ṭ-ṭāwila · al-KU-tub al-ja-DEE-da ʿa-LAA ṭ-ṭaa-WI-la', means: 'The new books are on the table' } },
      {
        check: {
          ask: 'Which sentence says “the new books arrived”?',
          replies: ['وصلت الكتب الجديدة', 'وصلوا الكتب الجدد', 'وصل الكتابان الجديدة'],
          right: 0,
          why: 'Books are things, so the verb is first and singular, “she,” and the describing word is feminine singular: الجديدة. وصلوا and الجدد are what you would use for people, and الكتابان is a dual.',
        },
      },
      { say: 'Say the pairs from the board to yourself once before moving on. Plurals only stick when your mouth knows them too.' },
      { say: 'Now the dual. You know ـان and ـين. Here is the trap: ـين is also a plural ending, so معلمين can be two teachers or several teachers.' },
      { say: 'Numbers and context decide. And another trap: a dual in a two-word phrase loses its ن. مكتبتا الجامعة is the university’s two libraries.' },
      {
        say: 'Keep the three faces of the dual in front of you.',
        board: {
          title: 'The dual in print',
          lines: [
            'كتابان   two books   (subject)',
            'كتابين   two books   (object, after a preposition)',
            'كتابا الطالب   the student’s two books: no ن before the owner',
            'معلمين   two teachers, or teachers: let context decide',
            'Look for اثنان / اثنين or a sentence that counts',
          ],
        },
      },
      { phrase: { text: 'عِنْدِي ثَلَاثَة أَقْلَام', say: 'ʿindī thalātha aqlām · ʿin-DEE tha-LAA-tha aq-LAAM', means: 'I have three pens' } },
      { phrase: { text: 'مَكْتَبَتَا الْجَامِعَة جَدِيدَتَان', say: 'maktabatā l-jāmiʿa jadīdatān · mak-ta-ba-TAA l-JAA-mi-ʿa ja-dee-da-TAAN', means: 'The university’s two libraries are new' } },
      {
        check: {
          ask: 'The page says مكتبتا الجامعة. How many libraries is that?',
          replies: ['One', 'Two', 'Many'],
          right: 1,
          why: 'The ـا ending with no ن, before the owner الجامعة, is a dual in a two-word phrase: two libraries. The ن dropped away because the next word “owns” it.',
        },
      },
      { say: 'Numbers hold a surprise. From three to ten, the number takes the OPPOSITE gender of what it counts: a masculine thing gets ة, a feminine thing none.' },
      {
        say: 'Study these four. Then we count something.',
        board: {
          title: 'Three to ten flips the gender',
          lines: [
            'ثلاثة كتب   three books   (كتاب is masculine: ة)',
            'خمسة أقلام   five pens   (قلم is masculine: ة)',
            'ثلاث مدارس   three schools   (مدرسة is feminine: no ة)',
            'خمس سيارات   five cars   (سيارة is feminine: no ة)',
            'Past ten, a singular returns: عشرون كتابا',
          ],
        },
      },
      {
        solve: {
          title: 'Count the buildings',
          prompt: 'A notice reads: في المدينة ثلاث مدارس وخمسة مكاتب. Read the numbers with the gender flip in mind. How many buildings are there in all?',
          answer: 8,
          accept: ['٨', 'eight'],
          unit: 'buildings',
          hints: [
            'ثلاث is three, and ثلاثة also is three. Both are three; the ة only matches the gender of the thing counted.',
            'مدارس are schools: three. مكاتب are offices: خمسة is five.',
            'Three schools and five offices make eight.',
          ],
          solution: 'ثلاث مدارس is three schools (مدرسة is feminine, so the number has no ة). خمسة مكاتب is five offices (مكتب is masculine, so ة). 3 + 5 = 8.',
          after: 'The flip is odd at first. By the tenth sentence your eye does it for you.',
        },
      },
      {
        check: {
          ask: 'Which one is correct for “three books”?',
          replies: ['ثلاث كتب', 'ثلاثة كتب', 'ثلاثة كتاب'],
          right: 1,
          why: 'كتاب is masculine, so the number takes ة: ثلاثة. And from three to ten the thing counted is a plural: كتب, not the singular كتاب.',
        },
      },
      {
        lab: {
          title: 'Samir’s noticeboard',
          at: 2,
          intro: 'Come to the newsstand. Samir pins notices to his board each morning. Read three of them with him, plurals and numbers included.',
          steps: [
            { do: 'Read the first notice: في الصف ستة طلاب', see: 'Samir counts on his fingers. “Six students. طالب is masculine, so the number takes ة: ستة, then the plural طلاب.”' },
            {
              do: 'Read the second notice: عندنا مكتبتان',
              ask: 'How many libraries do they have?',
              replies: ['One', 'Two', 'Three'],
              right: 1,
              why: 'مكتبتان is the dual: exactly two libraries. A dual needs no number in front of it.',
            },
            {
              do: 'Read the third notice: المدارس مفتوحة',
              ask: 'Why is مفتوحة feminine singular?',
              replies: ['The schools are things, so a plural of things acts like “she”', 'There is only one school', 'It is a dual'],
              right: 0,
              why: 'مدارس is a plural of things, so the describing word is feminine singular: مفتوحة. For people it would be different: الطلاب الجدد, with a plural describing word.',
            },
          ],
          record: 'Write one sentence about the notices, using a broken plural and a number.',
          after: 'Plurals, duals and numbers on a real board. This is what a street looks like in print.',
        },
      },
      { speak: { text: 'عِنْدِي خَمْسَة أَقْلَام', say: 'ʿindī khamsa aqlām · ʿin-DEE KHAM-sa aq-LAAM', means: 'I have five pens' } },
      { speak: { text: 'فِي الْمَكْتَبَة ثَلَاث مَجَلَّات', say: 'fī l-maktaba thalāth majallāt · fee l-MAK-ta-ba tha-LAATH ma-jal-LAAT', means: 'There are three magazines in the library' } },
      { speak: { text: 'اِشْتَرَيْتُ كِتَابَيْن', say: 'ishtaraytu kitābayn · ish-ta-RAY-tu ki-TAA-bayn', means: 'I bought two books' } },
      { phrase: { text: 'فِي الصَّفّ سِتَّة طُلَّاب', say: 'fī ṣ-ṣaff sitta ṭullāb · fee ṣ-ṢAFF SIT-ta ṭul-LAAB', means: 'There are six students in the class' } },
      { translate: { ask: 'Write in Arabic or romanization: “I have three pens.”', accept: [...arabic('عندي ثلاثة أقلام'), ...roman('ʿindī thalātha aqlām')], hint: 'ʿindī, then three with ة (قلم is masculine)' } },
      { translate: { ask: 'Write in Arabic or romanization: “The university has two libraries.”', accept: [...arabic('للجامعة مكتبتان', 'في الجامعة مكتبتان', 'عند الجامعة مكتبتان'), ...roman('lil-jāmiʿa maktabatān', 'li-l-jāmiʿa maktabatān', 'fī l-jāmiʿa maktabatān')], hint: 'say “for the university” and then the dual of مكتبة' } },
      {
        listen: {
          text: 'فِي الصَّفّ سِتَّة طُلَّاب',
          ask: 'How many students are in the class?',
          replies: ['Six', 'Three', 'Sixteen'],
          right: 0,
          why: 'ستة is six. Sixteen would be ستة عشر, with عشر added, and طالبا in the singular.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does “the books are new” (الكتب جديدة) use a feminine singular describing word, and when does that rule not apply?',
          look: ['things', 'feminine', 'singular', 'people'],
          model: 'A plural of things acts like one feminine thing, so the describing word and a verb after it are feminine singular: الكتب جديدة. People are different: they take a plural describing word, like الطلاب الجدد.',
        },
      },
      { pause: PAUSE },
      { say: 'Well done. Next we turn to the verb forms, where one shadda hides inside the page and the rest of the sentence has to find it.' },
    ],
    recap: [
      'A broken plural keeps the root and changes the shape: باب → أبواب, يوم → أيام, سؤال → أسئلة, مدينة → مدن.',
      'A plural of things acts like one feminine thing, and a verb before it stays singular.',
      'The dual loses its ن before an owner: مكتبتا الجامعة is two libraries. And ـين can be two or several, so let context decide.',
      'Three to ten flips gender: ثلاثة كتب but ثلاث مدارس. Past ten the counted thing returns to the singular.',
    ],
    words: [
      { term: 'صَحِيفَة / صُحُف (ṣaḥīfa / ṣuḥuf)', means: 'newspaper / newspapers', say: 'sa-HEE-fa / SU-huf' },
      { term: 'بَاب / أَبْوَاب (bāb / abwāb)', means: 'door / doors', say: 'BAAB / ab-WAAB' },
      { term: 'مَجَلَّة (majalla)', means: 'magazine', say: 'ma-JAL-la' },
      { term: 'طَاوِلَة (ṭāwila)', means: 'table', say: 'ṬAA-wi-la' },
      { term: 'جَامِعَة (jāmiʿa)', means: 'university', say: 'JAA-mi-ʿa' },
      { term: 'صَفّ (ṣaff)', means: 'class, row', say: 'ṢAFF' },
      { term: 'ثَلَاثَة (thalātha)', means: 'three', say: 'tha-LAA-tha' },
      { term: 'خَمْسَة (khamsa)', means: 'five', say: 'KHAM-sa' },
      { term: 'سِتَّة (sitta)', means: 'six', say: 'SIT-ta' },
      { term: 'اِثْنَان (ithnān)', means: 'two', say: 'ith-NAAN' },
    ],
    homework: {
      deed: 'Find and sort ten plurals, duals and numbers in real Arabic text',
      how: '1. Open an Arabic news page or a menu. 2. Copy ten phrases that hold a plural, a dual or a number. 3. For each, write the singular, the root, and what the number or plural counts. 4. Mark each as broken plural, sound plural or dual. 5. Check three of them in a dictionary. Keep the list.',
      link: 'https://www.aljazeera.net',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab301-7',
    title: 'Practice: telling verb forms apart from their clues',
    minutes: 13,
    goals: [
      'Use the clue letters and the objects of a verb to name its form',
      'Read a bare أ-verb as “I do” or as a Form IV past',
      'Compare three verbs from one root and say how they differ',
    ],
    steps: [
      {
        say: 'Today you tell verb forms apart when the page hides half the evidence. The shadda and the vowels are gone, so you read the clues that remain.',
        board: {
          title: 'ARAB 301 · Clues to the form',
          lines: [
            'يت… at the start: Form V (taʿallama)',
            'يست… or است…: Form X',
            'What follows: two objects often means Form II or IV',
            'A bare أ: “I do” or the Form IV past',
            'Last judge: the whole sentence',
          ],
        },
      },
      { say: 'First, a reminder from unit 1: Form I is the plain verb, Form II doubles the middle letter, Form V adds ت to it, and Form X begins with است.' },
      { say: 'One root can give you several verbs in a row. Take خ ر ج, the root of going out. Watch what the front letters do.' },
      {
        say: 'Three verbs from one root, each with a different meaning. Notice what shows in print.',
        board: {
          title: 'One root, three verbs: خ ر ج',
          lines: [
            'خرج   kharaja — went out (Form I)',
            'أخرج   akhraja — took out (Form IV)',
            'استخرج   istakhraja — extracted (Form X)',
            'The extra أ and است show on the page',
            'Form IV is Form I with something “made to happen”',
          ],
        },
      },
      { phrase: { text: 'خَرَجَ الْمُدِير مِنْ مَكْتَبِه', say: 'kharaja l-mudīr min maktabih · KHA-ra-ja l-mu-DEER min mak-ta-BIH', means: 'The manager went out of his office' } },
      { phrase: { text: 'اِسْتَخْرَجَ الصَّحَفِيّ الْمَعْلُومَات', say: 'istakhraja ṣ-ṣaḥafī l-maʿlūmāt · is-TAKH-ra-ja ṣ-ṣa-ha-FEE l-maʿ-loo-MAAT', means: 'The journalist extracted the information' } },
      {
        solve: {
          title: 'Which form is it?',
          prompt: 'The page says يتكلم المعلم ببطء (“the teacher speaks slowly”). The first word starts with يت and has a hidden shadda. Type the Form number, 1 to 10, of يتكلم.',
          answer: 5,
          accept: ['V', 'v', 'five'],
          hints: [
            'The clue is يت at the front: a يـ for “he,” and then a ت that belongs to the verb itself.',
            'The ت in front of a doubled middle letter is the mark of the form “done to oneself.”',
            'That is Form V: takallama, “he spoke,” from كلّم, “spoke to.”',
          ],
          solution: 'يتكلم begins with يـ (“he”) and a ت that belongs to the verb. A ت in front of the doubled-middle shape is Form V, takallama: “spoke,” the self-directed form of kallama, “spoke to.”',
          after: 'The ت gave it away. A clue that stays on the page is worth ten that do not.',
        },
      },
      { say: 'Say the Form II doubled letter with a little push: ʿal-la-ma. That doubled sound is the shadda you cannot see on the page.' },
      { say: 'Now two objects. A verb that takes a person and a thing is often Form II or IV: “taught the students reading.”' },
      {
        say: 'Read this line slowly. The two objects tell you what the shadda would have told you.',
        board: {
          title: 'Two objects: Form II or IV',
          lines: [
            'علّم الأستاذ الطلاب القراءة',
            '  The professor taught the students reading',
            'درس الطالب القراءة   one object: studied reading',
            'علم + a person + a thing: Form II, “taught”',
            'علم + one thing: Form I, “knew”',
          ],
        },
      },
      { phrase: { text: 'عَلَّمَ الْأُسْتَاذ الطُّلَّاب الْقِرَاءَة', say: 'ʿallama l-ustādh aṭ-ṭullāb al-qirāʾa · ʿAL-la-ma l-us-TAADH aṭ-ṭul-LAAB al-qi-RAA-ʾa', means: 'The professor taught the students reading' } },
      {
        check: {
          ask: 'The page says يتعلم الطلاب القواعد. The يت at the front points to which meaning?',
          replies: ['They learn', 'They teach', 'They inquire'],
          right: 0,
          why: 'يتعلم is Form V: the ت stays on the page, and Form V is the self-directed form of “taught”: learns. Teaches is يعلّم, with no ت, and inquires is يستعلم, with ست.',
        },
      },
      { say: 'Now the bare أ. A verb that opens with أ can be “I do it” (أكتب, I write) or a Form IV past (أخرج, took out). Print cannot tell them apart.' },
      {
        say: 'A two-step test. First: does the root have a common Form I? Second: what does the rest of the sentence say about time and the doer?',
        board: {
          title: 'The bare أ verb',
          lines: [
            'أكتب كتابا   I write a book   (ك ت ب is Form I)',
            'أرسل رسالة أمس   he sent a message yesterday',
            'أرسل رسالة غدا   I will send… (غدا, tomorrow)',
            '“Yesterday” says past, so Form IV: he sent',
            'No clue? Ask the sentence, or ask a person',
          ],
        },
      },
      {
        check: {
          ask: 'The page says أرسل رسالة إلى المدير بالأمس. What does أرسل mean here?',
          replies: ['I send', 'He sent', 'Sending'],
          right: 1,
          why: 'بالأمس means “yesterday,” so the verb is past: Form IV arsala, he sent. “I send” would need a present-time word like الآن, “now.”',
        },
      },
      { say: 'Notice what that example did. One small word, أمس, chose the form. Verbs are rarely read alone. Look for a time word near them.' },
      { say: 'The last judge is the whole sentence: the tense words, the subject, the objects, the preposition. Collect them all before you decide.' },
      {
        solve: {
          title: 'Find the root of a Form X verb',
          prompt: 'The headline verb is استخرجوا (“they extracted”). Peel the است that marks Form X and the وا ending. Type the three root letters.',
          answer: 'خرج',
          accept: ['خ ر ج', 'خ-ر-ج', 'khrj', 'kh-r-j'],
          hints: [
            'وا at the end is the “they” ending, and است at the front is the Form X marker.',
            'What is left is خرج. It is also the plain Form I verb, “went out.”',
            'The letters are خ, then ر, then ج.',
          ],
          solution: 'است is the Form X marker and وا is the “they” ending. What remains is خ ر ج, the root of going out. Form X turns it into “brought it out, extracted.”',
          after: 'Peel the clues, and the old root is waiting underneath.',
        },
      },
      {
        check: {
          ask: 'Same root, خ ر ج. Which verb means “he went out”?',
          replies: ['استخرج', 'أخرج', 'خرج'],
          right: 2,
          why: 'خرج is Form I, kharaja: he went out. أخرج is Form IV, took out, and استخرج is Form X, extracted.',
        },
      },
      {
        lab: {
          title: 'Samir’s verb headlines',
          at: 2,
          intro: 'Come to the newsstand. Today’s headlines are full of verbs, and each one wears a form. Read three of them with Samir.',
          steps: [
            {
              do: 'Read the first headline: تستخدم الشركة تقنية جديدة',
              ask: 'What does the first word say the company does?',
              replies: ['It uses', 'It learns', 'It sends'],
              right: 0,
              why: 'تستخدم is the present of Form X, istakhdama: it uses. The تست at the front is the clue, and تقنية جديدة is “new technology.”',
            },
            {
              do: 'Read the second: يتعلم الأطفال العربية',
              ask: 'Is this “learn” or “teach”?',
              replies: ['Teach', 'Learn', 'Send'],
              right: 1,
              why: 'يتعلم has the ت of Form V: the children learn Arabic. If it said يعلّم with no ت, it would be “teaches.”',
            },
            { do: 'Read the third: أرسل الوزير رسالة أمس', see: 'Samir taps أمس: “yesterday.” So أرسل is a past, Form IV: the minister sent a message. “One word like that settles a whole verb.”' },
          ],
          record: 'Write three verbs from your own reading and name each one’s form from its clues.',
          after: 'You read verbs by their clues now. The page hid half the evidence, and you still found them.',
        },
      },
      { phrase: { text: 'أَكْتُب رِسَالَة كُلّ يَوْم', say: 'aktub risāla kull yawm · AK-tub ri-SAA-la KULL yawm', means: 'I write a message every day' } },
      { speak: { text: 'عَلَّمَ الْأُسْتَاذ الطُّلَّاب الْقِرَاءَة', say: 'ʿallama l-ustādh aṭ-ṭullāb al-qirāʾa · ʿAL-la-ma l-us-TAADH aṭ-ṭul-LAAB al-qi-RAA-ʾa', means: 'The professor taught the students reading' } },
      { speak: { text: 'يَتَعَلَّم الْأَطْفَال الْعَرَبِيَّة', say: 'yataʿallam al-aṭfāl al-ʿarabiyya · ya-ta-ʿAL-lam al-aṭ-FAAL al-ʿa-ra-BEE-ya', means: 'The children are learning Arabic' } },
      { speak: { text: 'أَرْسَلْتُ رِسَالَة إِلَى الْمُدِير', say: 'arsaltu risāla ilā l-mudīr · ar-SAL-tu ri-SAA-la i-LAA l-mu-DEER', means: 'I sent a message to the manager' } },
      { translate: { ask: 'Write in Arabic or romanization: “The students are learning Arabic.”', accept: [...arabic('الطلاب يتعلمون العربية', 'يتعلم الطلاب العربية'), ...roman('{a|}ṭ-ṭullāb yataʿallamūn {a|}l-ʿarabiyya', 'yataʿallam {a|}ṭ-ṭullāb {a|}l-ʿarabiyya')], hint: 'Form V of the root ع ل م' } },
      { translate: { ask: 'Write in Arabic or romanization: “I sent a message.”', accept: [...arabic('أرسلت رسالة'), ...roman('arsaltu risāla')], hint: 'the Form IV past with the “I” ending ـت' } },
      {
        listen: {
          text: 'تَعَلَّمْتُ الْعَرَبِيَّة فِي الْجَامِعَة',
          ask: 'What did the speaker do?',
          replies: ['Learned Arabic', 'Taught Arabic', 'Asked about Arabic'],
          right: 0,
          why: 'تعلمت is Form V with the “I” ending: I learned. Taught would be علّمت, with no ت in front, and asked about would be استعلمت.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell the forms of a verb apart in print, when the shadda and vowels are not shown?',
          look: ['clue', 'ت', 'است', 'object', 'context'],
          model: 'Look first at the letters that remain: يت or ت in front for Form V, است or يست for Form X, a bare أ for Form IV or “I.” Then count the objects, and finally let the whole sentence, with its time words, decide.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next lesson we put it all together: a real paragraph, read start to finish with no marks.' },
    ],
    recap: [
      'Clues that stay on the page: يت for Form V, يست or است for Form X, an extra أ for Form IV.',
      'Two objects, a person and a thing, usually mean Form II or IV: “taught the students reading.”',
      'A bare أ verb is “I do it” or the Form IV past. A time word like أمس or غدا usually settles it.',
      'One root can give several verbs: خرج went out, أخرج took out, استخرج extracted. Peel the clue letters to find the root.',
    ],
    words: [
      { term: 'خَرَجَ (kharaja)', means: 'he went out', say: 'KHA-ra-ja' },
      { term: 'أَخْرَجَ (akhraja)', means: 'he took out', say: 'AKH-ra-ja' },
      { term: 'اِسْتَخْرَجَ (istakhraja)', means: 'he extracted', say: 'is-TAKH-ra-ja' },
      { term: 'عَلَّمَ (ʿallama)', means: 'he taught', say: 'ʿAL-la-ma' },
      { term: 'تَعَلَّمَ (taʿallama)', means: 'he learned', say: 'ta-ʿAL-la-ma' },
      { term: 'تَكَلَّمَ (takallama)', means: 'he spoke', say: 'ta-KAL-la-ma' },
      { term: 'أَرْسَلَ (arsala)', means: 'he sent', say: 'AR-sa-la' },
      { term: 'رِسَالَة (risāla)', means: 'message, letter', say: 'ri-SAA-la' },
      { term: 'مُدِير (mudīr)', means: 'manager', say: 'mu-DEER' },
      { term: 'مَعْلُومَات (maʿlūmāt)', means: 'information', say: 'maʿ-loo-MAAT' },
    ],
    homework: {
      deed: 'Name the form of eight Arabic verbs from their clues',
      how: '1. From an Arabic news page, copy eight sentences that each have a verb with an extra أ, ت or است at the front, or a verb of unknown form. 2. For each verb, write the clue you used, your guess at the form and the meaning. 3. Look up the root in an online dictionary and mark each guess right or fixed. 4. Note which clue helped most. Keep the list.',
      link: 'https://www.aljazeera.net',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab301-8',
    title: 'Practice: reading a short text with no marks at all',
    minutes: 14,
    goals: [
      'Read a short paragraph through without stopping at every unknown word',
      'Choose which two or three words to look up',
      'Say what the text means in one sentence in English',
    ],
    steps: [
      {
        say: 'Time to read a whole text. One word is a puzzle; a paragraph is a story, and the story helps you with the puzzles. Five moves, in order.',
        board: {
          title: 'ARAB 301 · Reading a text',
          lines: [
            '1. Look first: names, digits, long vowels, repeated words',
            '2. Read to the end of the sentence, marking what you do not know',
            '3. Peel, root, pattern on the words that matter',
            '4. Look up at most three words',
            '5. Say what it means in one sentence',
          ],
        },
      },
      { say: 'The first habit is the hard one. Do not stop at an unknown word. Mark it, read on, and let the sentence tell you what kind of word it is.' },
      {
        say: 'Here is today’s text, a notice from a library. Read the first two sentences on your own for ten seconds.',
        board: {
          title: 'A notice from the library',
          lines: [
            'افتتحت المكتبة الوطنية معرضا جديدا للكتب أمس',
            '  The National Library opened a new book exhibition yesterday',
            'يضم المعرض أكثر من ألف كتاب',
            '  The exhibition holds more than a thousand books',
          ],
        },
      },
      { say: 'Do not translate word by word yet. Read the whole line for its shape: a verb, a place, a thing, a time. The shape is the first draft of the meaning.' },
      { say: 'Look at افتتحت. It ends in ت, which can mean “I” or “she.” But المكتبة comes next, as the subject. So it is “she”: the library opened.' },
      {
        check: {
          ask: 'The page says افتتحت المكتبة معرضا. Who opened it?',
          replies: ['I did', 'The library did', 'You did'],
          right: 1,
          why: 'The ت can be “I” or “she,” but المكتبة follows as the subject, so it is “she”: the library opened. If it were “I,” there would be no separate subject after the verb.',
        },
      },
      {
        say: 'Now sentences three and four. Time and entry: the details a reader wants first.',
        board: {
          title: 'The rest of the notice',
          lines: [
            'ويستقبل الزوار من الساعة التاسعة صباحا إلى الخامسة مساء',
            '  It receives visitors from nine AM to five PM',
            'الدخول مجاني',
            '  Entry is free',
          ],
        },
      },
      { say: 'Read the times. الساعة التاسعة is “the ninth hour,” nine o’clock. صباحا is morning and مساء is evening. من is “from,” and إلى is “to.”' },
      { phrase: { text: 'يَضُمّ الْمَعْرِض أَكْثَر مِنْ أَلْف كِتَاب', say: 'yaḍumm al-maʿriḍ akthar min alf kitāb · ya-DUMM al-MAʿ-riḍ AK-thar min ALF ki-TAAB', means: 'The exhibition holds more than a thousand books' } },
      {
        solve: {
          title: 'How long is it open?',
          prompt: 'The notice says visitors are received من الساعة التاسعة صباحا إلى الخامسة مساء (“from nine in the morning to five in the evening”). How many hours a day is the exhibition open?',
          answer: 8,
          accept: ['٨', 'eight'],
          unit: 'hours',
          hints: [
            'Nine in the morning is 9 o’clock. Five in the evening is 17:00, or 5 PM.',
            'Count from 9 AM up to 5 PM.',
            'From 9 to 17 is 8 hours.',
          ],
          solution: 'التاسعة صباحا is 9 AM and الخامسة مساء is 5 PM. From 9 AM to 5 PM is 8 hours.',
          after: 'Reading the numbers gave you a fact. Reading is for getting facts.',
        },
      },
      { say: 'You did not need a dictionary for any of that. Notice how much came from peeling, patterns and the sentence alone.' },
      { say: 'Now step four: choose what to look up. Words the sentence already explains need no dictionary. Spend your three lookups on words the meaning hangs on.' },
      {
        say: 'Here is a hard one. زوار, “visitors,” is a broken plural. Its singular is زائر, and the root is hiding.',
        board: {
          title: 'الزوار: where is the root?',
          lines: [
            'الزوار   the visitors: ال + زوار',
            'Singular: زائر (zāʾir), a visitor, the doer shape فاعل',
            'The hamza ئ stands where a hidden و was',
            'Root ز و ر: زار he visited, زيارة a visit',
            'Hidden و or ي is trap four again, in a new coat',
          ],
        },
      },
      {
        solve: {
          title: 'Find the root of الزوار',
          prompt: 'The text says الزوار, “the visitors.” Peel ال, think of its singular زائر, and remember that a hamza and a long vowel can both hide a letter. Type the root.',
          answer: 'زور',
          accept: ['ز و ر', 'ز-و-ر', 'zwr', 'z-w-r'],
          hints: [
            'The singular is زائر: the doer shape, with a hamza where the middle root letter was.',
            'The other form of the word is زار, “he visited,” with an alif for the hidden middle letter.',
            'The root is ز, then و, then ر.',
          ],
          solution: 'الزوار is ال + زوار, the broken plural of زائر. In زائر the hamza replaces a hidden و, and in زار the alif hides it too. The root is ز و ر: visit.',
          after: 'Two words, one root. Your dictionary page is under ز و ر.',
        },
      },
      { say: 'Step five. Close the page and say what it meant, in one sentence. If you cannot, you lost the thread, not a word. Go back and reread.' },
      {
        check: {
          ask: 'Which one-sentence summary fits the notice best?',
          replies: ['The National Library opened a new book exhibition; entry is free', 'The National Library sells a thousand books for free', 'The exhibition opens tomorrow at nine'],
          right: 0,
          why: 'The notice says the library opened an exhibition yesterday, it holds over a thousand books, it has set hours, and entry is free. Nothing is sold, and nothing says tomorrow.',
        },
      },
      {
        lab: {
          title: 'Samir’s job notice',
          at: 2,
          intro: 'Come to the newsstand. Samir clipped a notice from the small ads. It is short, but every word counts. Read it with him.',
          steps: [
            { do: 'Take the clipping', see: 'Three short lines, no marks: مطلوب معلم للغة العربية. العمل من الأحد إلى الخميس. الراتب جيد. Samir smiles. “Move your eye, not your lips.”' },
            {
              do: 'Read the first line',
              ask: 'What is wanted?',
              replies: ['An Arabic teacher', 'An Arabic book', 'A library'],
              right: 0,
              why: 'مطلوب is “wanted,” معلم is “teacher,” and للغة is ل + ال + لغة: for the language. So an Arabic teacher is wanted.',
            },
            {
              do: 'Read the second line',
              ask: 'On which days is the work?',
              replies: ['From Sunday to Thursday', 'From Monday to Friday', 'On weekends only'],
              right: 0,
              why: 'من الأحد إلى الخميس: from Sunday to Thursday, the working week in several Arab countries. الأحد is the first day, from أحد, “one.”',
            },
            { do: 'Say what the whole notice means', see: 'You say: an Arabic teacher is wanted, Sunday to Thursday, with a good salary. Samir nods. “That is reading. Not one vowel, and you have the whole job.”' },
          ],
          record: 'Copy a three-line notice from an Arabic site and write the one sentence it says.',
          after: 'A whole notice, read without a single mark. The five moves are yours now.',
        },
      },
      { speak: { text: 'يَضُمّ الْمَعْرِض أَكْثَر مِنْ أَلْف كِتَاب', say: 'yaḍumm al-maʿriḍ akthar min alf kitāb · ya-DUMM al-MAʿ-riḍ AK-thar min ALF ki-TAAB', means: 'The exhibition holds more than a thousand books' } },
      { speak: { text: 'الدُّخُول مَجَّانِيّ', say: 'ad-dukhūl majjānī · ad-du-KHOOL maj-jaa-NEE', means: 'Entry is free' } },
      { speak: { text: 'مَطْلُوب مُعَلِّم لِلُّغَة الْعَرَبِيَّة', say: 'maṭlūb muʿallim lil-lugha l-ʿarabiyya · maṭ-LOOB mu-ʿAL-lim lil-LU-gha l-ʿa-ra-BEE-ya', means: 'An Arabic teacher is wanted' } },
      { phrase: { text: 'الْمَعْرِض جَدِيد وَالدُّخُول مَجَّانِيّ', say: 'al-maʿriḍ jadīd wa-d-dukhūl majjānī · al-MAʿ-riḍ ja-DEED wa-d-du-KHOOL maj-jaa-NEE', means: 'The exhibition is new and entry is free' } },
      { phrase: { text: 'الرَّاتِب جَيِّد', say: 'ar-rātib jayyid · ar-RAA-tib JAY-yid', means: 'The salary is good' } },
      { phrase: { text: 'الْعَمَل مِنَ الْأَحَد إِلَى الْخَمِيس', say: 'al-ʿamal min al-aḥad ilā l-khamīs · al-ʿA-mal min al-A-had i-LAA l-kha-MEES', means: 'The work is from Sunday to Thursday' } },
      { translate: { ask: 'Write in Arabic or romanization: “Entry is free.”', accept: [...arabic('الدخول مجاني', 'الدخول مجانا'), ...roman('{a|}d-dukhūl majjānī', '{a|}d-dukhūl majjānan')], hint: 'the noun for entering, then “free”' } },
      { translate: { ask: 'Write in Arabic or romanization: “The exhibition is open.”', accept: [...arabic('المعرض مفتوح'), ...roman('{a|}l-maʿriḍ maftūḥ')], hint: 'the exhibition, then the “thing done” of ف ت ح' } },
      {
        listen: {
          text: 'الْمَعْرِض مَفْتُوح مِنَ التَّاسِعَة',
          ask: 'When does the exhibition open?',
          replies: ['At nine', 'At five', 'At noon'],
          right: 0,
          why: 'التاسعة is “the ninth hour,” nine o’clock. Five would be الخامسة, and noon الثانية عشرة.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do when a paragraph has words you do not know?',
          look: ['read on', 'mark', 'sentence', 'look up', 'root'],
          model: 'Do not stop. Mark the unknown word and read to the end of the sentence, so the context suggests its kind. Peel and find the root of the words that matter, look up at most three, then say the meaning in one sentence.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 2 is done. You have practiced the whole method. In unit 3 you meet the people who read Arabic for a living, and what they actually do with it.' },
    ],
    recap: [
      'Read in five moves: look first, read on past unknown words, peel and root the ones that matter, look up three at most, then say it in one sentence.',
      'The context settles ambiguous endings: ت after a verb is “she” when a subject like المكتبة follows.',
      'A hamza or an alif in the middle can hide a root letter: زوار and زائر both come from ز و ر.',
      'If you cannot say what a text means in one sentence, reread: you lost the thread, not a word.',
    ],
    words: [
      { term: 'مَعْرِض (maʿriḍ)', means: 'exhibition, fair', say: 'MAʿ-riḍ' },
      { term: 'زَائِر / زُوَّار (zāʾir / zuwwār)', means: 'visitor / visitors', say: 'ZAA-ʾir / zuw-WAAR' },
      { term: 'مَجَّانِيّ (majjānī)', means: 'free of charge', say: 'maj-jaa-NEE' },
      { term: 'أَمْس (ams)', means: 'yesterday', say: 'AMS' },
      { term: 'صَبَاحًا (ṣabāḥan)', means: 'in the morning', say: 'sa-BAA-han' },
      { term: 'مَسَاءً (masāʾan)', means: 'in the evening', say: 'ma-SAA-ʾan' },
      { term: 'أَحَد (aḥad)', means: 'Sunday (also: one)', say: 'A-had' },
      { term: 'خَمِيس (khamīs)', means: 'Thursday', say: 'kha-MEES' },
      { term: 'رَاتِب (rātib)', means: 'salary', say: 'RAA-tib' },
      { term: 'لُغَة (lugha)', means: 'language', say: 'LU-gha' },
    ],
    homework: {
      deed: 'Read a short Arabic text in five moves and retell it in English',
      how: '1. Find a four-to-six sentence text in Arabic (a news item, a notice or a short article). 2. Do the five moves: look first, read on past unknown words, peel and root the key ones, look up three words at most. 3. Write a one-sentence English summary, then a longer retelling. 4. List your three looked-up words with root and pattern. Keep the page.',
      link: 'https://www.bbc.com/arabic',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab301-9',
    title: 'On the job: a news desk reads three headlines',
    minutes: 13,
    goals: [
      'Read a headline built on a noun of action and say its gist',
      'Keep a headline log with an honest confidence column',
      'Write a short, plain email that reports what you read',
    ],
    steps: [
      {
        say: 'Welcome to unit 3: on the job. Picture a small news-monitoring desk. Your manager, Dana, wants the gist of three Arabic headlines by ten o’clock.',
        board: {
          title: 'The request',
          lines: [
            'Dana: “Give me the gist of three headlines by 10:00.”',
            'Tool: a headline log in Google Sheets or Excel',
            'A dictionary first; a machine translator only as a check',
            'Rule: say how sure you are',
            'Result: a short email, not a pile of notes',
          ],
        },
      },
      { say: 'This is real work. Monitoring desks, newsrooms and research offices all start with a person who can read a headline quickly and honestly.' },
      {
        say: 'Here are the three headlines, exactly as printed. Read them once, with no help, and notice what they have in common.',
        board: {
          title: 'Three headlines',
          lines: [
            'افتتاح معرض الكتاب في المكتبة الوطنية غدا',
            'ارتفاع أسعار الخبز في المدينة',
            'إغلاق الطريق الرئيسي بسبب الأمطار',
            'No verb anywhere: each opens with a noun of action',
          ],
        },
      },
      { say: 'Each starts with a noun of action: افتتاح “opening,” ارتفاع “rise,” إغلاق “closing.” That keeps headlines short. Learn the shape; read them all.' },
      {
        say: 'The shape is easy to spot: an ا at the front and a long ā before the last letter. Each noun is built from a verb you already know.',
        board: {
          title: 'The noun of action',
          lines: [
            'إغلاق ighlāq ← أغلق closed (Form IV)',
            'افتتاح iftitāḥ ← افتتح opened (Form VIII)',
            'ارتفاع irtifāʿ ← ارتفع rose (Form VIII)',
            'استخدام istikhdām ← استخدم used (Form X)',
            'Clue: ا in front, long ā before the last letter',
          ],
        },
      },
      { phrase: { text: 'اِفْتِتَاح مَعْرِض الْكِتَاب غَدًا', say: 'iftitāḥ maʿriḍ al-kitāb ghadan · if-ti-TAAH MAʿ-riḍ al-ki-TAAB GHA-dan', means: 'The book fair opens tomorrow (lit. the opening of the book fair)' } },
      { phrase: { text: 'إِغْلَاق الطَّرِيق الرَّئِيسِيّ', say: 'ighlāq aṭ-ṭarīq ar-raʾīsī · igh-LAAQ aṭ-ṭa-REEQ ar-ra-ʾee-SEE', means: 'Closure of the main road' } },
      {
        solve: {
          title: 'The root of a headline noun',
          prompt: 'Peel the shape from افتتاح (iftitāḥ, “opening”): the ا in front, the ت of the pattern and the long ā. Type the three root letters.',
          answer: 'فتح',
          accept: ['ف ت ح', 'ف-ت-ح', 'ftḥ', 'fth', 'f-t-ḥ', 'f-t-h'],
          hints: [
            'The pattern افتعال puts an ا in front, a ت after the first root letter, and a long ā before the last.',
            'Take those away: three letters are left, the root of “open.”',
            'The letters are ف, then ت, then ح. Compare مفتوح, “open.”',
          ],
          solution: 'افتتاح follows افتعال: ا in front, a ت from the pattern, a long ā. The root is ف ت ح, the same root as مفتوح, “open.” It is the noun of action of افتتح, “he opened.”',
          after: 'Root found. Now the gist comes without effort.',
        },
      },
      {
        check: {
          ask: 'Which of these is a noun of action, like افتتاح?',
          replies: ['مغلق', 'غالق', 'إغلاق'],
          right: 2,
          why: 'إغلاق has the ا in front and the long ā before the last letter. مغلق is “closed” (the thing done), and غالق would be “one who closes” (the doer).',
        },
      },
      { say: 'Now the tools. Dana keeps a headline log: one row for each headline, with the columns below. It keeps the original text safe next to your reading.' },
      {
        say: 'Copy the headline exactly. Never retype it from memory, because one wrong letter changes a word.',
        board: {
          title: 'The headline log',
          lines: [
            'A  date and the site it came from',
            'B  the headline, copied exactly as printed',
            'C  the roots and patterns you used',
            'D  the gist in English, one line',
            'E  confidence: high, medium or low',
          ],
        },
      },
      { say: 'Confidence is the honest column. High: you could defend every word. Low: a key word was a guess. A flagged low is good work; a hidden guess is not.' },
      {
        check: {
          ask: 'You are sure of a headline except for one key word you guessed. What goes in the confidence column?',
          replies: ['High, because most words are clear', 'Low or medium, with the word noted', 'Nothing: leave it blank'],
          right: 1,
          why: 'If a key word was a guess, the gist rests on it. Mark it low or medium and name the word, so Dana knows what to double-check. Hiding a guess is the one real mistake here.',
        },
      },
      { say: 'Order of tools matters. Guess from root and pattern, then use the dictionary. Use a machine translator last, only as a check, and note disagreements.' },
      {
        say: 'Here is the email a good reader sends. Short, in order, with the doubt in plain sight.',
        board: {
          title: 'The email to Dana',
          lines: [
            'Subject: Gist of 3 headlines, 10:00',
            '1. National Library book fair opens tomorrow (high)',
            '2. Bread prices rising in the city (medium)',
            '3. Main road closed because of rain (high)',
            'Please check: I read أسعار as “prices.”',
          ],
        },
      },
      { say: 'Two rules of the trade. Quote the headline exactly, and add no fact it does not state. A gist is your reading of a headline, never the news itself.' },
      {
        lab: {
          title: 'The desk at Samir’s stand',
          at: 2,
          intro: 'Come to the newsstand. Samir plays Dana today and has the three headlines on a clipboard. Fill in the log with him, row by row.',
          steps: [
            {
              do: 'Read row one: افتتاح معرض الكتاب في المكتبة الوطنية غدا',
              ask: 'What is the gist?',
              replies: ['The book fair opens tomorrow at the National Library', 'The National Library closed yesterday', 'A book is wanted at the library'],
              right: 0,
              why: 'افتتاح is “opening,” معرض الكتاب is “the book fair,” and غدا is “tomorrow.” The place is المكتبة الوطنية, the National Library.',
            },
            {
              do: 'Read row two: ارتفاع أسعار الخبز في المدينة',
              ask: 'The word أسعار is a broken plural. What is its singular?',
              replies: ['عسر', 'سعر', 'أسعر'],
              right: 1,
              why: 'The shape أفعال is a common plural, like أقلام from قلم. So أسعار is the plural of سعر, “price,” and the headline says bread prices are rising.',
            },
            {
              do: 'Read row three: إغلاق الطريق الرئيسي بسبب الأمطار',
              ask: 'What does بسبب الأمطار tell you?',
              replies: ['The road is closed because of the rains', 'The road will open after the rains', 'There is no rain this week'],
              right: 0,
              why: 'بسبب means “because of.” الأمطار is “the rains,” the plural of مطر. A noun of action, then the cause.',
            },
            { do: 'Send the log and the email to Samir', see: 'He reads it aloud, one row at a time, and stops at your note about أسعار. “Good,” he says. “You told me where you were unsure. I trust the rest more for it.”' },
          ],
          record: 'Copy one headline from an Arabic news site and write its noun of action, its root and its gist.',
          after: 'Three rows, three honest readings. That is what a desk wants first thing in the morning.',
        },
      },
      { speak: { text: 'اِفْتِتَاح مَعْرِض الْكِتَاب غَدًا', say: 'iftitāḥ maʿriḍ al-kitāb ghadan · if-ti-TAAH MAʿ-riḍ al-ki-TAAB GHA-dan', means: 'The book fair opens tomorrow' } },
      { speak: { text: 'إِغْلَاق الطَّرِيق الرَّئِيسِيّ', say: 'ighlāq aṭ-ṭarīq ar-raʾīsī · igh-LAAQ aṭ-ṭa-REEQ ar-ra-ʾee-SEE', means: 'Closure of the main road' } },
      { speak: { text: 'اِرْتِفَاع أَسْعَار الْخُبْز', say: 'irtifāʿ asʿār al-khubz · ir-ti-FAAʿ as-ʿAAR al-KHUBZ', means: 'Rise in bread prices' } },
      { phrase: { text: 'اِرْتِفَاع أَسْعَار الْخُبْز', say: 'irtifāʿ asʿār al-khubz · ir-ti-FAAʿ as-ʿAAR al-KHUBZ', means: 'Rise in bread prices' } },
      { phrase: { text: 'أَنَا أَقْرَأ الْعُنْوَان وَأَكْتُب الْمُلَخَّص', say: 'anā aqraʾ al-ʿunwān wa-aktub al-mulakhkhaṣ · a-NAA aq-RAʾ al-ʿun-WAAN wa-AK-tub al-mu-LAKH-khaṣ', means: 'I read the headline and write the summary' } },
      { translate: { ask: 'Write in Arabic or romanization: “The road is closed because of the rain.”', accept: [...arabic('الطريق مغلق بسبب الأمطار', 'الطريق مغلق بسبب المطر', 'إغلاق الطريق بسبب الأمطار'), ...roman('{a|}ṭ-ṭarīq mughlaq bi-sabab {a|}l-amṭār', '{a|}ṭ-ṭarīq mughlaq bi-sabab {a|}l-maṭar', 'ighlāq {a|}ṭ-ṭarīq bi-sabab {a|}l-amṭār')], hint: 'the road, “closed,” then بسبب and the rains' } },
      { translate: { ask: 'Write in Arabic or romanization: “Bread prices are rising.”', accept: [...arabic('أسعار الخبز ترتفع', 'ترتفع أسعار الخبز', 'ارتفاع أسعار الخبز'), ...roman('asʿār {a|}l-khubz tartafiʿ', 'tartafiʿ asʿār {a|}l-khubz', 'irtifāʿ asʿār {a|}l-khubz')], hint: 'prices of bread, and a verb from ر ف ع' } },
      {
        listen: {
          text: 'اِفْتِتَاح الْمَعْرِض غَدًا',
          ask: 'When does the exhibition open?',
          replies: ['Yesterday', 'Today', 'Tomorrow'],
          right: 2,
          why: 'غدا means “tomorrow.” Yesterday is أمس, and today is اليوم. The noun of action افتتاح says “opening.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn a headline into a gist you could send a manager?',
          look: ['noun of action', 'root', 'confidence', 'dictionary', 'email'],
          model: 'Spot the noun of action, peel it to its root and name the verb behind it. Check key words in a dictionary, mark your confidence honestly, add no facts, and send a short email with the doubts named.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the first job. Next, a different desk: a front desk, with a guest and a form in Arabic.' },
    ],
    recap: [
      'Arabic headlines often open with a noun of action: افتتاح, ارتفاع, إغلاق. Peel it to its root and name the verb behind it.',
      'A headline log keeps the exact original beside your gist and a confidence column that says where you guessed.',
      'Order of tools: root and pattern first, dictionary second, machine translator last, as a check only.',
      'A good report quotes exactly, adds no facts, and says plainly what it is unsure of.',
    ],
    words: [
      { term: 'اِفْتِتَاح (iftitāḥ)', means: 'opening', say: 'if-ti-TAAH' },
      { term: 'إِغْلَاق (ighlāq)', means: 'closing, closure', say: 'igh-LAAQ' },
      { term: 'اِرْتِفَاع (irtifāʿ)', means: 'rise, increase', say: 'ir-ti-FAAʿ' },
      { term: 'سِعْر / أَسْعَار (siʿr / asʿār)', means: 'price / prices', say: 'SIʿR / as-ʿAAR' },
      { term: 'خُبْز (khubz)', means: 'bread', say: 'KHUBZ' },
      { term: 'طَرِيق (ṭarīq)', means: 'road', say: 'ṭa-REEQ' },
      { term: 'مَطَر / أَمْطَار (maṭar / amṭār)', means: 'rain / rains', say: 'MA-ṭar / am-ṬAAR' },
      { term: 'بِسَبَب (bi-sabab)', means: 'because of', say: 'bi-SA-bab' },
      { term: 'مُلَخَّص (mulakhkhaṣ)', means: 'summary', say: 'mu-LAKH-khaṣ' },
      { term: 'رَئِيسِيّ (raʾīsī)', means: 'main, chief', say: 'ra-ʾee-SEE' },
      { term: 'مَدِينَة (madīna)', means: 'city', say: 'ma-DEE-na' },
    ],
    homework: {
      deed: 'Build a three-headline log and send the gist to someone',
      how: '1. Open an Arabic news site and pick three headlines. 2. In Google Sheets or Excel make columns for date and site, the headline copied exactly, roots and patterns, the gist in English and your confidence. 3. Fill all three rows, checking key words in a dictionary. 4. Write a four-line email with the three gists and one note of doubt, and send it to a friend, a teacher or yourself.',
      link: 'https://www.bbc.com/arabic',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab301-10',
    title: 'On the job: the front desk and the arrival form',
    minutes: 13,
    goals: [
      'Read the labels on a registration form from their roots and shapes',
      'Handle a guest’s personal details with care',
      'Write a handoff note the next person can act on',
    ],
    steps: [
      {
        say: 'Welcome back. Today you work a front desk, where Arabic is in a guest’s hand, not a newspaper: a registration card to read, and a person waiting.',
        board: {
          title: 'The case',
          lines: [
            'A small guesthouse. You volunteer at the front desk',
            'A guest hands you an Arabic registration card',
            'Your job: read the labels, point, be polite',
            'Tools: the card, a labels cheat sheet, the shift log',
            'Result: a handoff note for the next shift',
          ],
        },
      },
      { say: 'Nobody expects fluent Arabic from a volunteer. They expect accuracy about what you can read, patience, and honesty about what you cannot.' },
      {
        say: 'First the labels. Read each one slowly. You know most of the roots already.',
        board: {
          title: 'The labels on the card',
          lines: [
            'الاسم الكامل   full name',
            'تاريخ الميلاد   date of birth',
            'الجنسية   nationality',
            'رقم جواز السفر   passport number',
            'رقم الهاتف   phone number',
          ],
        },
      },
      { say: 'Two more lines are the stay itself, plus the place for a signature and an email.' },
      {
        say: 'Notice the nouns of action again: arriving, leaving, signing. Each comes from a verb form you can name.',
        board: {
          title: 'The rest of the card',
          lines: [
            'تاريخ الوصول   arrival date',
            'تاريخ المغادرة   departure date',
            'التوقيع   signature',
            'البريد الإلكتروني   email',
            'وصول ← وصل · مغادرة ← غادر · توقيع ← وقّع',
          ],
        },
      },
      { say: 'Three shapes to see. وصول follows فعول from وصل. مغادرة is the noun of action of Form III, غادر. And توقيع is the noun of action of Form II, وقّع.' },
      { say: 'And الجنسية ends in ـية, which makes “the state of belonging.” It comes from جنس, “kind,” so it is belonging to a kind: nationality.' },
      {
        solve: {
          title: 'The root of “leaving”',
          prompt: 'The card says تاريخ المغادرة. Peel ال, the م and ة of the pattern, and the long ā. Type the three root letters.',
          answer: 'غدر',
          accept: ['غ د ر', 'غ-د-ر', 'ghdr', 'gh-d-r'],
          hints: [
            'The shape مفاعلة is the noun of action of Form III. Take off م, the long ā and ة.',
            'The letters left are غ, then د, then ر.',
            'Form III is غادر, “he left,” so the root is غ د ر.',
          ],
          solution: 'المغادرة = ال + مغادرة. The م and ة belong to the pattern مفاعلة, the long ā is Form III’s mark, and the root is غ د ر. Form III غادر means “he left.”',
          after: 'Now a long form label is just three letters and a pattern.',
        },
      },
      { phrase: { text: 'مَا اسْمُك الْكَامِل؟', say: 'mā ismuk al-kāmil · maa IS-muk al-KAA-mil', means: 'What is your full name?' } },
      { phrase: { text: 'مَا جِنْسِيَّتُك؟', say: 'mā jinsiyyatuk · maa jin-SIY-ya-tuk', means: 'What is your nationality?' } },
      { phrase: { text: 'اُكْتُب رَقْم هَاتِفِك هُنَا', say: 'uktub raqm hātifik hunā · UK-tub RAQM HAA-ti-fik hu-NAA', means: 'Write your phone number here' } },
      { phrase: { text: 'مِنْ فَضْلِك، وَقِّعْ هُنَا', say: 'min faḍlik, waqqiʿ hunā · min FAD-lik, WAQ-qiʿ hu-NAA', means: 'Please sign here' } },
      {
        check: {
          ask: 'Which label asks for the date the guest was BORN?',
          replies: ['تاريخ الوصول', 'تاريخ الميلاد', 'تاريخ المغادرة'],
          right: 1,
          why: 'ميلاد is “birth,” from و ل د. وصول is arriving, and مغادرة is leaving. All three follow تاريخ, “date of.”',
        },
      },
      { say: 'Now the part that matters most. Passport numbers, birth dates and phone numbers are personal data. Follow your workplace’s rules for them.' },
      { say: 'Do not photograph or copy a document without being told to. Do not read details aloud where others can hear. If you are unsure, ask your supervisor.' },
      {
        check: {
          ask: 'A guest asks you to type her passport number into the form from a photo on her phone. What do you do?',
          replies: ['Type it for her', 'Hand her the card and let her write it herself', 'Skip the field and say nothing'],
          right: 1,
          why: 'Reading labels is your job. The guest writing her own number avoids your slips with Arabic and Latin digits and keeps her details in her hands. Skipping the field leaves the card incomplete.',
        },
      },
      { say: 'Know where to stop. A medical or legal form, or anything a mistake could harm, needs a qualified interpreter. Many hospitals offer one free.' },
      {
        say: 'The result of a shift is a handoff note. Four parts: what happened, what is done, what is not, and what you need.',
        board: {
          title: 'The handoff note',
          lines: [
            'Guest: Arabic-speaking, arriving Thursday, leaving Sunday',
            'Done: read the card labels, guest wrote her own details',
            'Not done: ID not copied; supervisor to do it',
            'Question: breakfast hours? Guest asked, I was unsure',
            'Next shift: please call the guest at 8 PM',
          ],
        },
      },
      {
        lab: {
          title: 'Professor Zaytoun’s mock desk',
          at: 0,
          intro: 'Come to the demonstration table. Professor Zaytoun has laid out a registration card, a pen and a shift log. You are the front desk today.',
          steps: [
            { do: 'Lay the card on the table', see: 'The card is printed in Arabic, with Eastern digits for the dates. “Read first,” says the professor. “Write nothing. The guest will do that.”' },
            {
              do: 'Read the label رقم جواز السفر',
              ask: 'What is this field asking for?',
              replies: ['Passport number', 'Phone number', 'Room number'],
              right: 0,
              why: 'رقم is “number,” and جواز السفر is “passport” (literally, “permit of travel”). The phone number is رقم الهاتف.',
            },
            {
              do: 'Read the departure date the guest wrote: ١٢/٥/٢٠٢٧',
              ask: 'In most Arab countries the day comes first. What date is this?',
              replies: ['Definitely 5 December', 'Probably 12 May: confirm by saying the month', 'It is not a date'],
              right: 1,
              why: 'Day first is the usual order there, so it reads 12 May. But a wrong date matters, so say the month aloud and let the guest confirm. The digits ٠ ١ ٢ ٣ are the ones from ARAB 103.',
            },
            { do: 'Write the handoff note in the shift log', see: 'You write the four parts: what happened, what is done, what is not, what you need. The professor reads it and nods. “The next person can act on this. That is the whole point.”' },
          ],
          record: 'Draft a four-line handoff note from an imagined shift at a front desk.',
          after: 'You read the card, kept the guest’s details hers, and left a note someone can use. That is a front desk done well.',
        },
      },
      { speak: { text: 'مَا جِنْسِيَّتُك؟', say: 'mā jinsiyyatuk · maa jin-SIY-ya-tuk', means: 'What is your nationality?' } },
      { speak: { text: 'اُكْتُب رَقْم هَاتِفِك هُنَا', say: 'uktub raqm hātifik hunā · UK-tub RAQM HAA-ti-fik hu-NAA', means: 'Write your phone number here' } },
      { speak: { text: 'مِنْ فَضْلِك، وَقِّعْ هُنَا', say: 'min faḍlik, waqqiʿ hunā · min FAD-lik, WAQ-qiʿ hu-NAA', means: 'Please sign here' } },
      { translate: { ask: 'Write in Arabic or romanization: “Please sign here.”', accept: [...arabic('من فضلك وقع هنا', 'وقع هنا من فضلك', 'وقع هنا'), ...roman('min faḍl{a|i}k waqqiʿ hunā', 'waqqiʿ hunā min faḍl{a|i}k', 'waqqiʿ hunā')], hint: 'the Form II command from و ق ع, then “here”' } },
      { translate: { ask: 'Write in Arabic or romanization: “What is your nationality?”', accept: [...arabic('ما جنسيتك', 'ما هي جنسيتك'), ...roman('mā jinsiyyat{u|a|i}k', 'mā hiya jinsiyyat{u|a|i}k')], hint: 'mā, then the ـية word from جنس with “your”' } },
      {
        listen: {
          text: 'تَارِيخ الْمُغَادَرَة يَوْم الْجُمُعَة',
          ask: 'When does the guest leave?',
          replies: ['On Thursday', 'On Saturday', 'On Friday'],
          right: 2,
          why: 'مغادرة is leaving, and يوم الجمعة is Friday. Thursday is يوم الخميس, and Saturday يوم السبت.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do, and not do, when a guest hands you a form in Arabic at a front desk?',
          look: ['read', 'labels', 'personal', 'privacy', 'handoff'],
          model: 'I read the labels from their roots and shapes and help by pointing, but I let the guest write her own details. I treat passport numbers and birth dates as private, follow my workplace’s rules, and leave a short handoff note.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next: a shop owner with a pile of customer reviews, and a spreadsheet to count them in.' },
    ],
    recap: [
      'Form labels are pattern words you know: وصول arriving, مغادرة leaving (Form III), توقيع signing (Form II), جنسية nationality (ـية).',
      'A volunteer at a desk reads and points; the guest writes her own details, especially numbers and passport data.',
      'Personal data is private: follow the workplace’s rules and ask a supervisor when unsure.',
      'For medical or legal forms, call a qualified interpreter. A handoff note says what happened, what is done, what is not and what you need.',
    ],
    words: [
      { term: 'اِسْم (ism)', means: 'name', say: 'ISM' },
      { term: 'تَارِيخ (tārīkh)', means: 'date, history', say: 'taa-REEKH' },
      { term: 'مِيلَاد (mīlād)', means: 'birth', say: 'mee-LAAD' },
      { term: 'جِنْسِيَّة (jinsiyya)', means: 'nationality', say: 'jin-SIY-ya' },
      { term: 'جَوَاز سَفَر (jawāz safar)', means: 'passport', say: 'ja-WAAZ SA-far' },
      { term: 'هَاتِف (hātif)', means: 'phone', say: 'HAA-tif' },
      { term: 'وُصُول (wuṣūl)', means: 'arrival', say: 'wu-ṢOOL' },
      { term: 'مُغَادَرَة (mughādara)', means: 'departure', say: 'mu-ghaa-DA-ra' },
      { term: 'تَوْقِيع (tawqīʿ)', means: 'signature', say: 'taw-QEEʿ' },
      { term: 'اِسْتِمَارَة (istimāra)', means: 'form (to fill in)', say: 'is-ti-MAA-ra' },
    ],
    homework: {
      deed: 'Make a labels cheat sheet from a real blank Arabic form',
      how: '1. Find a blank Arabic form online: a hotel registration card, a library membership form or an airline form. Use a blank sample, never anyone’s real details. 2. Copy twelve field labels. 3. In a sheet, give each its English meaning, root and pattern, and check each in a dictionary. 4. Write a four-line handoff note from an imagined desk shift. Keep both.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab301-11',
    title: 'On the job: customer reviews in a spreadsheet',
    minutes: 14,
    goals: [
      'Read short customer reviews and tag topic and tone honestly',
      'Count tags with a spreadsheet formula',
      'Report what a small sample can and cannot show',
    ],
    steps: [
      {
        say: 'Today the Arabic is informal. A café owner copied eight customer reviews and wants to know what they say. You have a spreadsheet and an afternoon.',
        board: {
          title: 'The request',
          lines: [
            'Owner of two cafés: “What do Arabic reviews say?”',
            'Eight reviews copied from a map site',
            'Tool: a spreadsheet, one column for each question',
            'Tags: topic, tone (pos, neg, mixed, unclear), how sure',
            'Result: a short note with counts and doubts',
          ],
        },
      },
      { say: 'Reviews are not newspaper Arabic: short, emotional, often in dialect. Market research and customer-support teams read them all day.' },
      {
        say: 'First the vocabulary you will meet again and again. You know the patterns, so most of these are easy to guess.',
        board: {
          title: 'Review words',
          lines: [
            'ممتاز excellent · رائع wonderful · لذيذ delicious',
            'سريع fast · بطيء slow · نظيف clean',
            'غالي expensive · رخيص cheap · بارد cold',
            'الخدمة service · السعر price · المكان the place',
            'أنصح بـ I recommend · لا أنصح I do not recommend',
          ],
        },
      },
      { say: 'Plurals help you read. In الأسعار غالية, “the prices are high,” the describing word is feminine singular, because prices are a plural of things.' },
      {
        say: 'Here are the first four reviews, as copied. Read each, then we tag them.',
        board: {
          title: 'Reviews 1 to 4',
          lines: [
            '1  الطعام لذيذ والخدمة سريعة',
            '2  الأسعار غالية والقهوة باردة',
            '3  مكان نظيف وموظفون لطفاء',
            '4  انتظرنا ساعة كاملة ولا أنصح بهذا المكان',
          ],
        },
      },
      {
        say: 'And the last four. The fifth has two sides, and the eighth is trouble.',
        board: {
          title: 'Reviews 5 to 8',
          lines: [
            '5  القهوة ممتازة لكن المكان صغير',
            '6  الخدمة بطيئة',
            '7  كل شيء رائع',
            '8  فين الطلب؟',
          ],
        },
      },
      {
        check: {
          ask: 'Review 2 says الأسعار غالية والقهوة باردة. What is its tone?',
          replies: ['Positive', 'Negative', 'Neutral'],
          right: 1,
          why: 'غالية here means “expensive,” and باردة is “cold.” Two complaints, so it is negative. Elsewhere غالي can mean “dear,” as of a person, but prices and cold coffee settle it.',
        },
      },
      { say: 'Review 8 is dialect. فين is Egyptian for “where” (others say وين); the formal word is أين. ARAB 302 covers dialects. For now, mark it, no guessing.' },
      {
        check: {
          ask: 'How should review 8, فين الطلب؟, be tagged?',
          replies: ['Positive, with high confidence', 'Negative, with high confidence', 'Unclear, with a note that it looks like dialect'],
          right: 2,
          why: 'You can read most of it: “where is the order?” It sounds impatient, but one question is not enough to be sure of the tone, and فين is dialect. Honest tag: unclear, plus a dialect note.',
        },
      },
      { say: 'Now the counting. A spreadsheet does the arithmetic if you keep one tag word per cell: pos, neg, mixed or unclear. Here are the formulas.' },
      {
        say: 'These work the same in Google Sheets and Excel. The tags are in column D, rows 2 to 9.',
        board: {
          title: 'Counting with a formula',
          lines: [
            '=COUNTIF(D2:D9,"neg")   counts the neg rows',
            '=COUNTA(A2:A9)   counts the reviews',
            '=COUNTIF(D2:D9,"neg")/COUNTA(A2:A9)   the share',
            'Format that cell as a percent',
            'A filter on the tag column sorts the reviews fast',
          ],
        },
      },
      {
        solve: {
          title: 'The share of negative reviews',
          prompt: 'You tag the eight reviews: 3 pos, 3 neg, 1 mixed, 1 unclear. What percent of the reviews are tagged neg? You may type 37.5 with or without the % sign.',
          answer: 37.5,
          unit: '%',
          hints: [
            'The share is neg reviews divided by all reviews.',
            'That is 3 ÷ 8.',
            '3 ÷ 8 is 0.375, which is 37.5%.',
          ],
          solution: 'The formula =COUNTIF(D2:D9,"neg")/COUNTA(A2:A9) gives 3/8 = 0.375. Formatted as a percent, that is 37.5%.',
          after: 'The number is easy. What to say about it is the hard part.',
        },
      },
      { say: 'The hard part: eight reviews are a hint, not a trend. Never say “customers think.” Say “in these eight reviews.” Take the names out before you share.' },
      {
        check: {
          ask: 'The owner says: “So 37% of all my customers are unhappy?” What do you reply?',
          replies: ['Yes, 37% of customers are unhappy', 'Of these 8 reviews, 3 were negative; 8 is too few to say it about all customers', 'Yes, but mostly on weekends'],
          right: 1,
          why: 'A sample of eight cannot speak for all customers, and reviewers are not typical anyway. Say what you counted, in the sample, and what you could not read. The weekend claim is invented.',
        },
      },
      { say: 'The last job is the note to the owner. It gives the counts, the main themes, the doubts, and one next step. Four or five sentences.' },
      {
        code: {
          title: 'The note to the owner',
          kind: 'write',
          prompt: 'Write a short note (about 45 to 110 words) to the café owner. Give the counts for the 8 reviews, say what customers praised and complained about, say what you could not read (the dialect review), and suggest one next step.',
          starter: 'Customers have mixed feelings about the cafés.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Says how many reviews: 8 or eight', uses: '\\b(8|eight)\\b', flags: 'i' },
            { name: 'Names the dialect review or a review you could not read', uses: 'dialect|unclear|could not read|couldn.t read' },
            { name: 'Mentions a praise or a complaint (coffee, service, prices, wait)', uses: 'coffee|service|price|wait|clean|food' },
            { name: 'Does not claim “all customers” or “everyone”', lacks: 'all (my )?customers|everyone' },
          ],
          hints: [
            'Open with the sample: “In these 8 reviews, 3 were positive, 3 negative…”',
            'Name one praise and one complaint, such as fast service and high prices.',
            'Say you could not read one review because it was dialect, then give one next step, like asking a native speaker.',
          ],
          solution: 'In these 8 reviews, 3 were positive, 3 negative, 1 mixed and 1 unclear. People praised the food, the clean place and the fast service. They complained about the prices, cold coffee and one long wait. I could not read one review because it is in dialect, so I marked it unclear. Eight reviews are too few to speak for every customer. A next step is to ask a native speaker to check that one and collect twenty more reviews.',
          review: 'The professor looks for honest wording about a small sample (these 8 reviews), counts that match the tags, one praise and one complaint, the unclear dialect review named, and no claim about all customers.',
          after: 'A clear note an owner can act on. It says what you counted, and what you do not know.',
        },
      },
      { phrase: { text: 'الطَّعَام لَذِيذ وَالْخِدْمَة سَرِيعَة', say: 'aṭ-ṭaʿām ladhīdh wa-l-khidma sarīʿa · aṭ-ṭa-ʿAAM la-DHEEDH wa-l-KHID-ma sa-REE-ʿa', means: 'The food is delicious and the service is fast' } },
      { phrase: { text: 'الْأَسْعَار غَالِيَة وَالْقَهْوَة بَارِدَة', say: 'al-asʿār ghāliya wa-l-qahwa bārida · al-as-ʿAAR GHAA-li-ya wal-QAH-wa BAA-ri-da', means: 'The prices are high and the coffee is cold' } },
      { phrase: { text: 'مَكَان نَظِيف وَمُوَظَّفُون لُطَفَاء', say: 'makān naẓīf wa-muwaẓẓafūn luṭafāʾ · ma-KAAN na-ZEEF wa-mu-waẓ-ẓa-FOON lu-ṭa-FAAʾ', means: 'A clean place and kind staff' } },
      { phrase: { text: 'لَا أَنْصَح بِهَذَا الْمَكَان', say: 'lā anṣaḥ bi-hādhā l-makān · laa AN-ṣaḥ bi-HAA-dhaa l-ma-KAAN', means: 'I do not recommend this place' } },
      { speak: { text: 'الطَّعَام لَذِيذ وَالْخِدْمَة سَرِيعَة', say: 'aṭ-ṭaʿām ladhīdh wa-l-khidma sarīʿa · aṭ-ṭa-ʿAAM la-DHEEDH wa-l-KHID-ma sa-REE-ʿa', means: 'The food is delicious and the service is fast' } },
      { speak: { text: 'الْأَسْعَار غَالِيَة وَالْقَهْوَة بَارِدَة', say: 'al-asʿār ghāliya wa-l-qahwa bārida · al-as-ʿAAR GHAA-li-ya wal-QAH-wa BAA-ri-da', means: 'The prices are high and the coffee is cold' } },
      { speak: { text: 'لَا أَنْصَح بِهَذَا الْمَكَان', say: 'lā anṣaḥ bi-hādhā l-makān · laa AN-ṣaḥ bi-HAA-dhaa l-ma-KAAN', means: 'I do not recommend this place' } },
      { translate: { ask: 'Write in Arabic or romanization: “The service is slow.”', accept: [...arabic('الخدمة بطيئة'), ...roman('{a|}l-khidma baṭīʾa')], hint: 'the service, then a feminine “slow”' } },
      { translate: { ask: 'Write in Arabic or romanization: “I recommend this place.”', accept: [...arabic('أنصح بهذا المكان'), ...roman('anṣaḥ bi-hādhā {a|}l-makān')], hint: 'the verb from ن ص ح with بـ, then “this place”' } },
      {
        listen: {
          text: 'الْقَهْوَة مُمْتَازَة لَكِنَّ الْمَكَان صَغِير',
          ask: 'What is the complaint?',
          replies: ['The place is small', 'The coffee is cold', 'The service is slow'],
          right: 0,
          why: 'ممتازة is “excellent,” but لكن marks the turn: the place, المكان, is صغير, small. Mixed review, one small complaint.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you report on a handful of reviews without claiming more than you know?',
          look: ['sample', 'counts', 'unclear', 'dialect', 'next step'],
          model: 'I tag each review honestly, mark what I cannot read as unclear, and count with a formula. Then I say “in these eight reviews,” give the counts, name my doubts, and suggest one next step instead of claiming what all customers think.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. The last lesson in this unit asks the hardest question of any job: what you may promise, and what you must pass to someone else.' },
    ],
    recap: [
      'Customer reviews are short, emotional and often in dialect. Tag topic and tone, and mark what you cannot read as unclear instead of guessing.',
      'One tag word per cell lets COUNTIF and COUNTA do the counting, and a percent format shows the share.',
      'Eight reviews are a hint, not a trend: say “in these eight reviews,” never “customers think.”',
      'A good note gives the counts, the main praise and complaint, the doubts and one next step. Remove names before sharing.',
    ],
    words: [
      { term: 'مُمْتَاز (mumtāz)', means: 'excellent', say: 'mum-TAAZ' },
      { term: 'رَائِع (rāʾiʿ)', means: 'wonderful', say: 'RAA-ʾiʿ' },
      { term: 'لَذِيذ (ladhīdh)', means: 'delicious', say: 'la-DHEEDH' },
      { term: 'سَرِيع (sarīʿ)', means: 'fast', say: 'sa-REEʿ' },
      { term: 'بَطِيء (baṭīʾ)', means: 'slow', say: 'ba-ṬEEʾ' },
      { term: 'نَظِيف (naẓīf)', means: 'clean', say: 'na-ZEEF' },
      { term: 'غَالِي (ghālī)', means: 'expensive, dear', say: 'GHAA-lee' },
      { term: 'رَخِيص (rakhīṣ)', means: 'cheap', say: 'ra-KHEEṢ' },
      { term: 'خِدْمَة (khidma)', means: 'service', say: 'KHID-ma' },
      { term: 'مَكَان (makān)', means: 'place', say: 'ma-KAAN' },
      { term: 'أَنْصَح (anṣaḥ)', means: 'I recommend, I advise', say: 'AN-ṣaḥ' },
      { term: 'لُطَفَاء (luṭafāʾ)', means: 'kind, nice (people)', say: 'lu-ṭa-FAAʾ' },
    ],
    homework: {
      deed: 'Tag eight Arabic reviews in a spreadsheet and count them',
      how: '1. Find eight short Arabic reviews of a restaurant, café or shop on a public map or review site. Copy them without the reviewers’ names. 2. In a sheet, make columns for the review, topic, tone (pos, neg, mixed, unclear) and your confidence. 3. Tag all eight and mark any dialect or unreadable one as unclear. 4. Count with =COUNTIF and write a four-sentence note that says what the sample cannot show. Keep the sheet and note.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab301-12',
    title: 'On the job: what a beginner reader may promise',
    minutes: 14,
    goals: [
      'Tell reading for the gist from translating and certifying',
      'Read the headings of a contract from their roots and patterns',
      'Write an honest reply that helps without overpromising',
    ],
    steps: [
      {
        say: 'This lesson is about the line between what you can do and what you may promise. Language professionals learn it early. It protects the client and you.',
        board: {
          title: 'The case',
          lines: [
            'A neighbor brings a rental contract in Arabic',
            '“Can you translate it for me?”',
            'You can read headings. You cannot certify',
            'Tools: a dictionary, a glossary, a second reader',
            'Result: an honest reply that still helps her',
          ],
        },
      },
      { say: 'The honest first step is to ask yourself which kind of work is being asked for. They are not the same, and the risks are very different.' },
      { say: 'A friend’s “translate this for me” can mean a quick gist over coffee, or a document that will be signed. The words are the same; the stakes are not.' },
      {
        say: 'Four levels of language work. You are at the first, and moving toward the second.',
        board: {
          title: 'Four levels of language work',
          lines: [
            'Gist: what a text is about (you, now)',
            'Gloss: word by word, with roots (you, soon)',
            'Draft translation: the whole text, revised by a second person',
            'Certified translation: a qualified translator signs it',
            'Interpreting speech is a different skill again',
          ],
        },
      },
      { say: 'The standard for translation services, ISO 17100, asks a second qualified person to check the work. Professionals call that step revision.' },
      {
        check: {
          ask: 'In professional translation, what does the second qualified person do?',
          replies: ['Pays the translator', 'Checks and corrects the translation', 'Signs the contract it covers'],
          right: 1,
          why: 'The reviser reads the translation against the original and fixes errors. A second pair of eyes is built into the standard because even good translators miss things.',
        },
      },
      { say: 'Offices set their own rules on foreign documents: courts, immigration, schools, banks. Some want a certified translation. Check their page first.' },
      {
        say: 'Now the contract. You cannot translate it, but you can read its headings, and that alone helps your neighbor.',
        board: {
          title: 'The contract’s headings',
          lines: [
            'عقد إيجار   lease contract',
            'المؤجر   the one who lets (landlord)',
            'المستأجر   the one who rents (tenant)',
            'مدة العقد   term of the contract',
            'مبلغ الإيجار الشهري   the monthly rent amount',
          ],
        },
      },
      { say: 'Look at the patterns. المؤجر has the Form II doer shape, مفعّل: the one who lets. المستأجر has the Form X doer shape: the one who takes on rent.' },
      {
        solve: {
          title: 'The root of “tenant”',
          prompt: 'Peel ال, the مست of Form X and the pattern from المستأجر (“the tenant”). The root begins with a hamza. Type the three root letters.',
          answer: 'أجر',
          accept: ['اجر', 'ا ج ر', 'أ ج ر', 'أ-ج-ر', 'ʾjr', 'ajr', 'ʾ-j-r', 'a-j-r'],
          hints: [
            'مستأجر = ال + مست + أجر. The مست is the Form X doer marker.',
            'What remains is a hamza, then ج, then ر.',
            'The root is أ ج ر, “wages, rent.”',
          ],
          solution: 'المستأجر = ال + مست (Form X doer) + أجر. The root is أ ج ر, the root of rent and wages. Form II أجّر is “to let,” Form X استأجر is “to rent.”',
          after: 'Now the two parties stay straight in your head: the one who lets and the one who takes.',
        },
      },
      {
        check: {
          ask: 'In a lease, which party pays the rent?',
          replies: ['المؤجر', 'المستأجر', 'Both of them'],
          right: 1,
          why: 'المستأجر is the Form X shape, the one who takes the place on rent: the tenant. المؤجر is the Form II shape, the one who lets it: the landlord.',
        },
      },
      { say: 'Now what do you say to her? Offer what you can do, say what you cannot, and name who can. Be warm and be clear.' },
      {
        say: 'Here is the shape of an honest reply. Notice how much help it still gives.',
        board: {
          title: 'An honest reply',
          lines: [
            'I can read the headings and tell you what they are.',
            'I can’t translate the whole contract or be sure of legal words.',
            'For signing, get a certified translator or a lawyer’s advice.',
            'I won’t guess at the parts about money or deadlines.',
            'Please don’t sign on my word.',
          ],
        },
      },
      {
        check: {
          ask: 'She says: “Just tell me roughly what clause 7 says. I will sign tonight.” What is the best reply?',
          replies: ['Read it aloud and give your best guess', 'Say a guess is unsafe for a contract; help her find a certified translator', 'Say you will not speak to her again'],
          right: 1,
          why: 'A guess about a legal term can cost her real money. The helpful answer is to decline the guess, say why, and help her find someone qualified. You stay kind, and you stay honest.',
        },
      },
      { say: 'Professionals keep a query list: each word or line they doubt, and why. It goes to the client or a colleague. Doubt is written down, not hidden.' },
      {
        lab: {
          title: 'The lease at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Professor Zaytoun has the lease page laid out. You are the volunteer, and your neighbor is waiting.',
          steps: [
            {
              do: 'Read the title: عقد إيجار',
              ask: 'What kind of document is it?',
              replies: ['A lease contract', 'A sales contract', 'A work permit'],
              right: 0,
              why: 'عقد is “contract,” and إيجار is “rent, lease,” from the root أ ج ر. A sales contract would be عقد بيع.',
            },
            {
              do: 'Read the line مبلغ الإيجار الشهري',
              ask: 'What does this heading introduce?',
              replies: ['The monthly rent amount', 'The date of signing', 'The landlord’s name'],
              right: 0,
              why: 'مبلغ is “amount,” الإيجار is “the rent,” and الشهري is “monthly.” A number should follow it. If you are unsure of the number, do not guess.',
            },
            {
              do: 'Choose what to tell your neighbor',
              ask: 'Which reply is right?',
              replies: ['“It is a normal lease, you can sign.”', '“I can read the headings. For signing you need a certified translator.”', '“I translated it all; it is fine.”'],
              right: 1,
              why: 'You read headings, not clauses. Telling her to sign, or that you translated it all, promises more than you can do. Offering the headings and naming a certified translator is honest and useful.',
            },
            { do: 'Write down your query list', see: 'You list three lines you could not read, and why. The professor reads it. “That list is the most professional thing on this table,” he says. “Anyone can sound sure. Few people write down where they are not.”' },
          ],
          record: 'Write two sentences saying what you can read and what you must pass on.',
          after: 'You helped her, and you did not overpromise. That is the whole skill.',
        },
      },
      {
        code: {
          title: 'Your reply to the neighbor',
          kind: 'write',
          prompt: 'Write a kind, honest reply (about 50 to 110 words) to the neighbor who asked you to translate the lease. Say what you can read, what you cannot do, and what she should do about signing.',
          starter: 'Sure, I will translate it for you.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Says what you can do: the headings or the title', uses: 'heading|title' },
            { name: 'Says what you cannot do', uses: 'cannot|can.t|not able|am not sure|not sure' },
            { name: 'Names a certified translator or a qualified person', uses: 'certified|qualified|professional' },
            { name: 'Does not promise or guarantee', lacks: 'guarantee|promise it|it is fine|you can sign' },
          ],
          hints: [
            'Start warmly, then say what you can do: read the headings and tell her what they are.',
            'Say plainly that you cannot translate the whole contract or be sure of legal words.',
            'End with the next step: a certified translator, or the landlord’s own translation, before she signs.',
          ],
          solution: 'Thank you for trusting me with this. I can read the title and the headings, and I can tell you that it is a lease with a monthly rent and a term. I cannot translate the whole contract, and I am not sure of the legal words. Please do not sign on my reading. Ask the landlord for an official translation, or find a certified translator. I am happy to go with you and read the headings aloud.',
          review: 'The professor looks for warmth, a clear statement of what the beginner can read (the title and headings), a plain statement of what she cannot do, a pointer to a certified or qualified translator, and no promise that the contract is safe.',
          after: 'Warm, clear and honest. A client would thank you for that reply.',
        },
      },
      { phrase: { text: 'هَذَا عَقْد إِيجَار', say: 'hādhā ʿaqd ījār · HAA-dhaa ʿAQD ee-JAAR', means: 'This is a lease contract' } },
      { phrase: { text: 'الْمُؤَجِّر وَالْمُسْتَأْجِر', say: 'al-muʾajjir wa-l-mustaʾjir · al-mu-ʾAJ-jir wal-mus-TAʾ-jir', means: 'The landlord and the tenant' } },
      { phrase: { text: 'هَذَا الْعَقْد يَحْتَاج إِلَى مُتَرْجِم مُعْتَمَد', say: 'hādhā l-ʿaqd yaḥtāj ilā mutarjim muʿtamad · HAA-dhaa l-ʿAQD yaḥ-TAAJ i-LAA mu-TAR-jim muʿ-TA-mad', means: 'This contract needs a certified translator' } },
      { phrase: { text: 'أَقْرَأ الْعُنْوَان فَقَط', say: 'aqraʾ al-ʿunwān faqaṭ · aq-RAʾ al-ʿun-WAAN FA-qaṭ', means: 'I only read the heading' } },
      { speak: { text: 'هَذَا عَقْد إِيجَار', say: 'hādhā ʿaqd ījār · HAA-dhaa ʿAQD ee-JAAR', means: 'This is a lease contract' } },
      { speak: { text: 'الْمُؤَجِّر وَالْمُسْتَأْجِر', say: 'al-muʾajjir wa-l-mustaʾjir · al-mu-ʾAJ-jir wal-mus-TAʾ-jir', means: 'The landlord and the tenant' } },
      { speak: { text: 'هَذَا الْعَقْد يَحْتَاج إِلَى مُتَرْجِم مُعْتَمَد', say: 'hādhā l-ʿaqd yaḥtāj ilā mutarjim muʿtamad · HAA-dhaa l-ʿAQD yaḥ-TAAJ i-LAA mu-TAR-jim muʿ-TA-mad', means: 'This contract needs a certified translator' } },
      { translate: { ask: 'Write in Arabic or romanization: “I only read the heading.”', accept: [...arabic('أقرأ العنوان فقط', 'أنا أقرأ العنوان فقط'), ...roman('{anā |}aqraʾ {a|}l-ʿunwān faqaṭ')], hint: 'I read, the heading, then “only”' } },
      { translate: { ask: 'Write in Arabic or romanization: “This contract needs a certified translator.”', accept: [...arabic('هذا العقد يحتاج إلى مترجم معتمد'), ...roman('hādhā {a|}l-ʿaqd yaḥtāj ilā mutarjim muʿtamad')], hint: 'this contract, “needs to,” a translator, then “certified”' } },
      {
        listen: {
          text: 'الْمُسْتَأْجِر يَدْفَع الْإِيجَار',
          ask: 'Who pays the rent?',
          replies: ['The landlord', 'The tenant', 'The manager'],
          right: 1,
          why: 'المستأجر is the one who takes the place on rent, the tenant, and يدفع is “pays.” The landlord is المؤجر.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between giving someone the gist of a document and translating it, and why does it matter?',
          look: ['gist', 'translate', 'certified', 'guess', 'second'],
          model: 'The gist says what a document is about and may be rough. A translation renders every part and should be revised by a second person, and a certified one is signed by a qualified translator. A guess about a contract can cost money, so I say what I can read and pass on the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 is done. You have seen four real jobs. In unit 4 you build something of your own and keep it: a reading log of real Arabic.' },
    ],
    recap: [
      'There are four levels of language work: gist, gloss, draft translation and certified translation. A beginner reader works at the first two.',
      'Professional translation is revised by a second qualified person. Offices have their own rules on which documents need a certified translation.',
      'Pattern words explain contract titles: المؤجر (Form II doer) lets, المستأجر (Form X doer) rents.',
      'Say what you can read, say what you cannot do, name who can, and write down what you are unsure of. Never guess about money, deadlines or legal terms.',
    ],
    words: [
      { term: 'عَقْد (ʿaqd)', means: 'contract', say: 'ʿAQD' },
      { term: 'إِيجَار (ījār)', means: 'rent, lease', say: 'ee-JAAR' },
      { term: 'مُؤَجِّر (muʾajjir)', means: 'landlord, the one who lets', say: 'mu-ʾAJ-jir' },
      { term: 'مُسْتَأْجِر (mustaʾjir)', means: 'tenant, the one who rents', say: 'mus-TAʾ-jir' },
      { term: 'مُتَرْجِم (mutarjim)', means: 'translator', say: 'mu-TAR-jim' },
      { term: 'مُعْتَمَد (muʿtamad)', means: 'certified, accredited', say: 'muʿ-TA-mad' },
      { term: 'مُدَّة (mudda)', means: 'term, period', say: 'MUD-da' },
      { term: 'مَبْلَغ (mablagh)', means: 'amount, sum', say: 'MAB-lagh' },
      { term: 'شَهْرِيّ (shahrī)', means: 'monthly', say: 'shah-REE' },
      { term: 'فَقَط (faqaṭ)', means: 'only', say: 'FA-qaṭ' },
    ],
    homework: {
      deed: 'Write what you can and cannot do, and a query list for a real page',
      how: '1. Write three to five sentences in English that you would say if someone asked you to translate an Arabic document: what you can read, what you cannot do, and who they should ask. 2. Pick a public Arabic page, such as a library’s opening hours or a city notice. 3. Read it, then write a query list of five words or lines you are unsure of, with the reason for each. 4. Say your statement aloud to someone and ask whether it sounds clear and kind.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab301-13',
    title: 'Project: plan your Arabic reading log',
    minutes: 14,
    goals: [
      'Choose a project that proves you can read unvoweled Arabic',
      'Set up a ten-column log and pick twenty real texts for it',
      'Write a plan with a schedule and a way to tell it worked',
    ],
    steps: [
      {
        say: 'Welcome to unit 4: your project. For four lessons you build one thing and keep it: a reading log of twenty real Arabic texts. Today you plan it.',
        board: {
          title: 'The project: your reading log',
          lines: [
            'Twenty real Arabic texts, in one spreadsheet',
            'Four sittings: plan, do, check, show',
            'Each row: peeled, rooted, guessed, then checked',
            'Today: plan it. Homework: build it and choose the texts',
            'It is yours to keep and to show',
          ],
        },
      },
      { say: 'Keep it small and finish it. A log of twenty rows you complete is worth more than a plan for two hundred you never start.' },
      { say: 'Why a log? Because anyone can say “I can read Arabic.” A log is proof: twenty rows, each one checked. A teacher, an employer or you can see it.' },
      {
        say: 'Twenty texts is a lot to pick at random, so sort them into four buckets of five. Each bucket is a different kind of reading.',
        board: {
          title: 'Four buckets of five',
          lines: [
            'Headlines: five from one news site, like BBC Arabic',
            'Signs and menu items: five, from photos or online menus',
            'Forms and notices: five labels from a blank form',
            'Sentences: five from one short article',
            'Public sources only. No private messages or papers',
          ],
        },
      },
      { say: 'Choosing well is half the project. Pick texts you can nearly read: about three new words a sentence. Too easy teaches nothing; too hard stalls you.' },
      {
        check: {
          ask: 'Which text should go in your log?',
          replies: ['A sentence where most words look familiar and three are new', 'A page of poetry with no word you know', 'A friend’s private message'],
          right: 0,
          why: 'About three new words is the sweet spot: enough to stretch you, few enough to solve by peeling and patterns. Poetry with no known words stalls you, and private messages are not yours to copy.',
        },
      },
      { say: 'Now the sheet. Ten columns, each with one job. Fill the first three when you collect a text, and the rest when you read it.' },
      {
        say: 'The log has ten columns. In Google Sheets or Excel, set the header row first and freeze it so it stays in view.',
        board: {
          title: 'The ten columns',
          lines: [
            'A number · B source and date · C text, copied exactly',
            'D pieces peeled · E root · F pattern',
            'G my guess · H dictionary check',
            'I confidence (high, medium, low) · J note',
            'Make I a dropdown: Data > Data validation',
          ],
        },
      },
      { say: 'One rule makes the log honest: the guess goes into column G before you look anything up. Column H is where you see how close you were.' },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'Each row takes about six minutes: peeling, rooting, guessing and checking. You will do 20 rows. How many hours of reading is that in all?',
          answer: 2,
          unit: 'hours',
          hints: [
            'Multiply the minutes by the rows.',
            '20 rows × 6 minutes is 120 minutes.',
            '120 minutes is 2 hours.',
          ],
          solution: '20 × 6 = 120 minutes, and 120 ÷ 60 = 2 hours. Spread over three working sittings that is about 40 minutes each: very doable.',
          after: 'Two hours of reading. A plan makes a big project small.',
        },
      },
      { say: 'Spread it out. Sitting two: the first twelve rows. Sitting three: the last eight, then an audit. Sitting four: the guide, the recording, showing it.' },
      {
        say: 'Last, a success test, written now, so you can tell at the end whether it worked. “Feels good” is not a test.',
        board: {
          title: 'Success checks',
          lines: [
            'All 20 rows filled, each root checked in a dictionary',
            'Every guess kept as I first wrote it, even the wrong ones',
            'A one-page guide and a 60-second recording',
            'Shown to one real person',
            'Anything I could not read is marked, never hidden',
          ],
        },
      },
      {
        check: {
          ask: 'Which one is the best success check for the log?',
          replies: ['I feel good about my Arabic', 'The log looks long', 'All 20 rows have a root checked in a dictionary'],
          right: 2,
          why: 'A good check can be answered yes or no by someone else. “Feels good” and “looks long” cannot be checked. Twenty rows with checked roots can.',
        },
      },
      { say: 'About sources: use public pages, write the site and date in column B, copy short lines only, and never take private messages or photos of people.' },
      {
        lab: {
          title: 'Choosing texts with Samir',
          at: 2,
          intro: 'Come to the newsstand. Samir has laid out a pile of cuttings, menus and notices. Help him choose five that are right for a log.',
          steps: [
            { do: 'Spread the pile on the counter', see: 'Headlines, a menu, a bus notice, a poem, a note in handwriting. “Not everything belongs in your log,” says Samir. “Pick for learning, not for show.”' },
            {
              do: 'Look at a headline: ارتفاع أسعار الخبز في المدينة',
              ask: 'Should it go in the headlines bucket?',
              replies: ['Yes: a noun of action, a plural and a place, all readable', 'No: it has too few words', 'No: it is not Arabic'],
              right: 0,
              why: 'It is short, real and full of what you practiced: ارتفاع is a noun of action, أسعار a broken plural, المدينة a peelable word. It is just the sort of row that teaches.',
            },
            {
              do: 'Look at a handwritten note',
              ask: 'Why should the log leave it out?',
              replies: ['It is hard to copy exactly, and it may be private', 'It is too short', 'It is not on a screen'],
              right: 0,
              why: 'Column C must hold the text copied exactly, and a private handwritten note is not yours to copy. Public, printed texts are the right sources.',
            },
            { do: 'Choose five and write each source and date', see: 'You write the site or street, and today’s date, beside each one. Samir nods. “Now a stranger could find every one of them. That is a real log.”' },
          ],
          record: 'Write the five sources you would pick and which bucket each belongs to.',
          after: 'You picked for learning, and you can trace every source. That is the first half of a good log.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in about 40 to 100 words: what the log is, the four buckets, your four sittings, and one way you will know it worked.',
          starter: 'I will read some Arabic.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Says 20 texts or twenty', uses: '\\b(20|twenty)\\b', flags: 'i' },
            { name: 'Mentions headlines and signs or menus', uses: 'headline' },
            { name: 'Mentions a dictionary check', uses: 'dictionary' },
            { name: 'Says when you will do it: sittings, days or a week', uses: 'sitting|day|week|session' },
          ],
          hints: [
            'Open with what you will build: a log of twenty real Arabic texts in a spreadsheet.',
            'Name the buckets: headlines, signs and menus, forms and notices, and article sentences.',
            'Say when you will work (four sittings) and how you will know it worked: every root checked in a dictionary.',
          ],
          solution: 'I will build a spreadsheet log of twenty real Arabic texts: five headlines, five signs and menu items, five form labels and five sentences from one article. In each row I will peel, find the root and pattern, guess the meaning, then check it in a dictionary. I will work in four sittings this week: plan, do, check and show. It worked if all twenty roots are checked and I can show the log to someone.',
          review: 'The professor looks for a clear description of the log (twenty texts, four buckets), the method (peel, root, pattern, guess, then a dictionary check), a schedule (four sittings) and a success test someone else could check.',
          after: 'A plan you can follow, and a test you can pass. Now go and build it.',
        },
      },
      { phrase: { text: 'أُرِيد أَنْ أَقْرَأ جَرِيدَة كُلّ يَوْم', say: 'urīd an aqraʾ jarīda kull yawm · u-REED an aq-RAʾ ja-REE-da KULL yawm', means: 'I want to read a newspaper every day' } },
      { phrase: { text: 'سَأَقْرَأ عِشْرِين نَصًّا', say: 'sa-aqraʾ ʿishrīn naṣṣan · sa-aq-RAʾ ʿish-REEN NAṢ-ṣan', means: 'I will read twenty texts' } },
      { phrase: { text: 'فِي الْجَدْوَل عَشَرَة أَعْمِدَة', say: 'fī l-jadwal ʿashara aʿmida · fee l-JAD-wal ʿa-SHA-ra aʿ-MI-da', means: 'The table has ten columns' } },
      { phrase: { text: 'أَكْتُب الْجَذْر وَالْوَزْن', say: 'aktub al-jadhr wa-l-wazn · AK-tub al-JADHR wal-WAZN', means: 'I write the root and the pattern' } },
      { speak: { text: 'أُرِيد أَنْ أَقْرَأ جَرِيدَة كُلّ يَوْم', say: 'urīd an aqraʾ jarīda kull yawm · u-REED an aq-RAʾ ja-REE-da KULL yawm', means: 'I want to read a newspaper every day' } },
      { speak: { text: 'سَأَقْرَأ عِشْرِين نَصًّا', say: 'sa-aqraʾ ʿishrīn naṣṣan · sa-aq-RAʾ ʿish-REEN NAṢ-ṣan', means: 'I will read twenty texts' } },
      { speak: { text: 'فِي الْجَدْوَل عَشَرَة أَعْمِدَة', say: 'fī l-jadwal ʿashara aʿmida · fee l-JAD-wal ʿa-SHA-ra aʿ-MI-da', means: 'The table has ten columns' } },
      { translate: { ask: 'Write in Arabic or romanization: “I will read twenty texts.”', accept: [...arabic('سأقرأ عشرين نصا', 'سأقرأ عشرين نص'), ...roman('sa-aqraʾ ʿishrīn naṣṣan', 'saʾaqraʾ ʿishrīn naṣṣan', 'sa-aqraʾ ʿishrīn naṣṣ')], hint: 'سـ for “will,” then the verb, “twenty,” and a singular text' } },
      { translate: { ask: 'Write in Arabic or romanization: “The table has ten columns.”', accept: [...arabic('في الجدول عشرة أعمدة', 'للجدول عشرة أعمدة'), ...roman('fī {a|}l-jadwal ʿashara aʿmida', 'lil-jadwal ʿashara aʿmida')], hint: 'in the table, then ten with ة and the plural of عمود' } },
      {
        listen: {
          text: 'عِنْدِي عِشْرُون نَصًّا',
          ask: 'How many texts does the speaker have?',
          replies: ['Two', 'Twelve', 'Twenty'],
          right: 2,
          why: 'عشرون is twenty, and after it the counted thing is singular: نصا. Two would be اثنان, and twelve اثنا عشر.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a reading log a good project, and how will you know yours worked?',
          look: ['real', 'twenty', 'dictionary', 'check', 'show'],
          model: 'A good log uses twenty real texts I can nearly read, a guess before every lookup, and a dictionary check on every root. It worked if all rows are filled and checked, every guess is kept as I first wrote it, and I can show it to a real person.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the doing. Build the sheet, collect the texts, and read your first twelve rows.' },
    ],
    recap: [
      'A good project is real and checkable: twenty Arabic texts in a log, each one peeled, rooted, guessed and then checked.',
      'Four buckets of five (headlines, signs and menus, forms and notices, article sentences) keep the reading varied.',
      'The log has ten columns and one honest rule: the guess is written before the dictionary is opened.',
      'Write the success test first: every root checked, every guess kept as first written, a guide and a recording, shown to one person.',
    ],
    words: [
      { term: 'سِجِلّ (sijill)', means: 'log, record', say: 'si-JILL' },
      { term: 'نَصّ / نُصُوص (naṣṣ / nuṣūṣ)', means: 'text / texts', say: 'NAṢṢ / nu-ṢOOṢ' },
      { term: 'جَدْوَل (jadwal)', means: 'table, schedule', say: 'JAD-wal' },
      { term: 'عَمُود / أَعْمِدَة (ʿamūd / aʿmida)', means: 'column / columns', say: 'ʿa-MOOD / aʿ-MI-da' },
      { term: 'خُطَّة (khuṭṭa)', means: 'plan', say: 'KHUṬ-ṭa' },
      { term: 'هَدَف (hadaf)', means: 'goal', say: 'HA-daf' },
      { term: 'عِشْرُون (ʿishrūn)', means: 'twenty', say: 'ʿish-ROON' },
      { term: 'جَرِيدَة (jarīda)', means: 'newspaper', say: 'ja-REE-da' },
      { term: 'مَصْدَر (maṣdar)', means: 'source', say: 'MAṢ-dar' },
      { term: 'مُلَاحَظَة (mulāḥaẓa)', means: 'note, remark', say: 'mu-laa-HA-ẓa' },
    ],
    homework: {
      deed: 'Build the ten-column log and collect twenty texts',
      how: '1. In Google Sheets or Excel, make the ten columns: number, source and date, text, pieces, root, pattern, guess, check, confidence, note. Freeze the header and make confidence a dropdown. 2. Choose twenty public texts, five in each bucket: headlines, signs and menu items, form labels, article sentences. 3. Paste each text, copied exactly, into column C with its source and date in column B. 4. Write your four-sitting plan and success checks in a tab named Plan.',
      link: 'https://www.google.com/sheets/about/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab301-14',
    title: 'Project: read your first entries, guess before you look',
    minutes: 14,
    goals: [
      'Work one row of the log from copy to dictionary check',
      'Keep your guess honest by writing it before you look anything up',
      'Handle a stuck row without losing the afternoon',
    ],
    steps: [
      {
        say: 'Welcome back. You planned the log, so today you read. Every row follows the same five moves, and you will do the first twelve rows this week.',
        board: {
          title: 'The routine for one row',
          lines: [
            '1  Copy the text exactly: paste, never retype',
            '2  Peel the small words, write the pieces in D',
            '3  Root in E, pattern in F',
            '4  Guess the meaning in G, before any lookup',
            '5  Check in H, then confidence in I and a note in J',
          ],
        },
      },
      { say: 'Set a timer. About six minutes a row is right. At eight minutes, put the row on a stuck list and move on. Finished rows beat one perfect row.' },
      {
        say: 'Here is a whole row, worked. Follow each column from left to right, then try one yourself.',
        board: {
          title: 'A worked row',
          lines: [
            'C  افتتاح مكتبة جديدة في المدينة',
            'D  افتتاح · مكتبة · جديدة · في · ال + مدينة',
            'E, F  ف ت ح noun of action · ك ت ب place · ج د د',
            'G  opening of a new library in the city',
            'H, I  dictionary agrees · high',
          ],
        },
      },
      { phrase: { text: 'اِفْتِتَاح مَكْتَبَة جَدِيدَة فِي الْمَدِينَة', say: 'iftitāḥ maktaba jadīda fī l-madīna · if-ti-TAAH MAK-ta-ba ja-DEE-da fee l-ma-DEE-na', means: 'The opening of a new library in the city' } },
      { say: 'Notice جديدة: its root is ج د د, with one letter twice. A doubled root prints as two identical letters, and the dictionary lists it under them.' },
      {
        solve: {
          title: 'Find the doubled root',
          prompt: 'The word is جديدة (“new”). Peel the ة and the long ī. Type the three root letters; two of them are the same.',
          answer: 'جدد',
          accept: ['ج د د', 'ج-د-د', 'jdd', 'j-d-d'],
          hints: [
            'Peel the ة ending. The long ī between the second and third letters is part of the pattern.',
            'The letters left are ج, then د, then د again.',
            'The root is ج د د: the same root as جدّد, “he renewed.”',
          ],
          solution: 'جديدة is the pattern فعيلة on the root ج د د, with a doubled last letter. The ة and the long ī belong to the pattern. In a dictionary it is under ج د د.',
          after: 'A doubled root, found. You will see these often: they are not mistakes.',
        },
      },
      { say: 'Say each finished row aloud, once. Your ear catches what your eye skips, and you are practicing for the recording you will make in lesson 16.' },
      { say: 'Why the guess goes first: look the word up before guessing and you cannot tell if you could read it. The gap between guess and check is your lesson.' },
      {
        check: {
          ask: 'Your guess in G was “rise.” The dictionary in H says “increase.” What do you do?',
          replies: ['Overwrite G so the sheet looks perfect', 'Keep G, write the dictionary meaning in H, and note the difference', 'Delete the row'],
          right: 1,
          why: 'Keep your guess as it was. The difference between G and H is your lesson, and a log with only perfect guesses proves nothing. A note like “close: rise ≈ increase” is gold.',
        },
      },
      { say: 'Use a machine translator last, after your guess and the dictionary, and note “machine differs” when it does. Never paste its output as your reading.' },
      {
        say: 'When a row fights back, you have five fixes before you give up. Try them in order.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Peel again: you may have left a piece on or cut a letter',
            'Two readings? Ask what the sentence needs: verb or thing',
            'Dialect word? Mark unclear, add a note, move on',
            'A plural of things? Look for the feminine singular word',
            'Stuck eight minutes: put it on the stuck list',
          ],
        },
      },
      { say: 'Two more traps, both about roots that look odd. They catch almost every reader once, so meet them now, on the board, before they catch you.' },
      {
        say: 'One is a doubled root. The other is a م that is not a pattern letter at all.',
        board: {
          title: 'Two odd roots',
          lines: [
            'جديدة ← ج د د   the last two letters are the same',
            'مد · رد · ضم   short words with a doubled root',
            'مدينة ← م د ن   here the م is a root letter',
            'If peeling a م leaves a root that fits no meaning,',
            'put it back, and check column H',
          ],
        },
      },
      {
        check: {
          ask: 'What is the root of مدينة (“city”)?',
          replies: ['د ي ن', 'م د ي', 'م د ن'],
          right: 2,
          why: 'Here the م is a root letter: مدينة is built on م د ن. Peeling the م would leave د ي ن, which means debt or religion, nothing like a city. The dictionary check catches it.',
        },
      },
      { say: 'So a م at the front is not always the pattern. When peeling it leaves a root that does not fit, put it back. Never skip column H.' },
      {
        lab: {
          title: 'Three rows with Samir',
          at: 2,
          intro: 'Come to the newsstand. Samir has three rows from his own log, copied from the street, and he wants your reading before he tells you his.',
          steps: [
            {
              do: 'Read the sign: ممنوع الوقوف',
              ask: 'What does it forbid?',
              replies: ['Standing or stopping here', 'Entering', 'Smoking'],
              right: 0,
              why: 'ممنوع is “forbidden,” and الوقوف is the noun of action of وقف, “stand, stop.” It is the sign for no stopping or parking.',
            },
            {
              do: 'Read the menu line: قائمة المشروبات',
              ask: 'What does it say?',
              replies: ['The list of foods', 'The drinks list', 'The prices'],
              right: 1,
              why: 'قائمة is “list” or “menu,” the doer shape of ق و م. المشروبات is “the things drunk,” the drinks, as in lesson 4. The drinks menu.',
            },
            {
              do: 'Check a row’s guess: his G says “library,” H says “library”',
              ask: 'What confidence goes in column I?',
              replies: ['Low', 'High', 'Leave it blank'],
              right: 1,
              why: 'The guess and the dictionary agree, so high is honest. Low is for a guess that rested on one word you doubted, and blank hides the information.',
            },
            { do: 'Add a stuck row to the list', see: 'You write the row number and why you are stuck: a word you could not peel. Samir nods. “A stuck list is not failure. It is what you ask a native speaker on Friday.”' },
          ],
          record: 'Do one full row of your own log, with all ten columns filled.',
          after: 'Three rows read, and one honestly marked stuck. That is how a log is kept.',
        },
      },
      { phrase: { text: 'قَائِمَة الْمَشْرُوبَات', say: 'qāʾimat al-mashrūbāt · QAA-ʾi-mat al-mash-roo-BAAT', means: 'The drinks list' } },
      { phrase: { text: 'مَمْنُوع الْوُقُوف', say: 'mamnūʿ al-wuqūf · mam-NOOʿ al-wu-QOOF', means: 'No stopping' } },
      { phrase: { text: 'أَكْتُب تَخْمِينِي ثُمَّ أَبْحَث فِي الْمُعْجَم', say: 'aktub takhmīnī thumma abḥath fī l-muʿjam · AK-tub takh-mee-NEE THUM-ma AB-ḥath fee l-MUʿ-jam', means: 'I write my guess, then I look in the dictionary' } },
      { speak: { text: 'اِفْتِتَاح مَكْتَبَة جَدِيدَة فِي الْمَدِينَة', say: 'iftitāḥ maktaba jadīda fī l-madīna · if-ti-TAAH MAK-ta-ba ja-DEE-da fee l-ma-DEE-na', means: 'The opening of a new library in the city' } },
      { speak: { text: 'قَائِمَة الْمَشْرُوبَات', say: 'qāʾimat al-mashrūbāt · QAA-ʾi-mat al-mash-roo-BAAT', means: 'The drinks list' } },
      { speak: { text: 'أَكْتُب تَخْمِينِي ثُمَّ أَبْحَث فِي الْمُعْجَم', say: 'aktub takhmīnī thumma abḥath fī l-muʿjam · AK-tub takh-mee-NEE THUM-ma AB-ḥath fee l-MUʿ-jam', means: 'I write my guess, then I look in the dictionary' } },
      { translate: { ask: 'Write in Arabic or romanization: “A new library in the city.”', accept: [...arabic('مكتبة جديدة في المدينة'), ...roman('maktaba jadīda fī {a|}l-madīna')], hint: 'a library, “new,” then in the city' } },
      { translate: { ask: 'Write in Arabic or romanization: “I write my guess first.”', accept: [...arabic('أكتب تخميني أولا', 'أكتب تخميني أولاً'), ...roman('aktub takhmīnī awwalan')], hint: 'the verb, “my guess,” then “first”' } },
      {
        listen: {
          text: 'قَائِمَة الْمَشْرُوبَات',
          ask: 'What is it?',
          replies: ['A list of foods', 'A list of drinks', 'A list of prices'],
          right: 1,
          why: 'المشروبات is “the things drunk,” from ش ر ب. Foods would be المأكولات, from أ ك ل.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write your guess before you check the dictionary, and what do you do when they differ?',
          look: ['guess', 'honest', 'differ', 'learn', 'note'],
          model: 'The guess shows whether I could read the word on my own. Checking first would hide that. When the dictionary differs, I keep my guess, write the real meaning and a note on the difference, because that gap is what I learn from.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next time you audit the log like an editor: count your slips, fix them, and ask a real person to check some rows.' },
    ],
    recap: [
      'Each row has the same moves: copy exactly, peel, root and pattern, guess, check, then confidence and a note.',
      'The guess goes in column G before the dictionary is opened. A difference between G and H is a lesson, not a failure.',
      'A doubled root, like ج د د, prints two identical letters. A م at the front is not always a pattern letter: مدينة is on م د ن.',
      'Stuck for eight minutes? Use the five fixes, then put the row on the stuck list for a person to answer.',
    ],
    words: [
      { term: 'تَخْمِين (takhmīn)', means: 'a guess', say: 'takh-MEEN' },
      { term: 'قَائِمَة (qāʾima)', means: 'list, menu', say: 'QAA-ʾi-ma' },
      { term: 'وُقُوف (wuqūf)', means: 'standing, stopping', say: 'wu-QOOF' },
      { term: 'جَدِيد (jadīd)', means: 'new', say: 'ja-DEED' },
      { term: 'لَافِتَة (lāfita)', means: 'sign, banner', say: 'LAA-fi-ta' },
      { term: 'نَوْع / أَنْوَاع (nawʿ / anwāʿ)', means: 'type / types', say: 'NAWʿ / an-WAAʿ' },
      { term: 'أَوَّلًا (awwalan)', means: 'first, firstly', say: 'AW-wa-lan' },
      { term: 'ثُمَّ (thumma)', means: 'then, after that', say: 'THUM-ma' },
      { term: 'بَحَثَ (baḥatha)', means: 'he searched, he looked for', say: 'BA-ḥa-tha' },
      { term: 'مَدِينَة (madīna)', means: 'city', say: 'ma-DEE-na' },
    ],
    homework: {
      deed: 'Read the first twelve rows of your log, guessing before looking',
      how: '1. Open your log and take rows 1 to 12. 2. For each row, work the five moves in order: peel in D, root in E, pattern in F, your guess in G, and only then the dictionary check in H. 3. Fill in confidence and a note in I and J. Time yourself: stop at eight minutes and add the row to a stuck list. 4. Keep your guesses as you wrote them, even when they are wrong.',
      link: 'https://en.wiktionary.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab301-15',
    title: 'Project: check your log and fix it',
    minutes: 14,
    goals: [
      'Audit every row and mark it right, fixed or unsure',
      'Name the kinds of slip and find your commonest one',
      'Ask a real person to check a few rows, and improve the sheet',
    ],
    steps: [
      {
        say: 'Welcome back. Today you stop being the reader and become the editor. Professionals revise their own work before anyone else sees it, and you will too.',
        board: {
          title: 'The audit',
          lines: [
            '✓  the dictionary agrees with my root and meaning',
            '✎  I fixed it: my first guess was wrong',
            '?  I could not settle it: ask a person',
            'Put one mark in a new column for every row',
            'Then count each mark with a formula',
          ],
        },
      },
      { say: 'Why audit? A mistake you catch yourself costs nothing. The same mistake caught by a customer or a teacher costs trust. You get to be the first reader.' },
      {
        say: 'Most slips in Arabic reading fall into five kinds. Learn their names, and you can see your own pattern.',
        board: {
          title: 'Five kinds of slip',
          lines: [
            '1  Peel: left a piece on, or cut off a root letter',
            '2  Root: took a pattern م or ت for a root letter',
            '3  Hidden letter: a و or ي behind an alif',
            '4  Number: a plural, dual or count misread',
            '5  Context: chose the wrong one of two readings',
          ],
        },
      },
      {
        check: {
          ask: 'A reader gives the root of قال as ق ا ل. Which kind of slip is that?',
          replies: ['Peel: an attached word left on', 'Context: the wrong reading', 'Hidden letter: the alif stands for و'],
          right: 2,
          why: 'In قال the alif hides a و, so the root is ق و ل. Reading the alif as a root letter is the hidden-letter slip, the one most readers make first.',
        },
      },
      { say: 'Do the audit in a fresh sitting, not straight after reading. After a break, your eyes forgive less, and that is exactly what an audit needs.' },
      { say: 'Work down the rows in order. Mark each one before you move to the next, and never leave a row without a mark.' },
      { say: 'J holds your notes, so add the mark in column K and the kind of slip in L. Then the sheet counts for you, and the commonest slip is your habit to fix.' },
      { say: 'One trap: in COUNTIF a ? is a wildcard for any single character. To count unsure rows, type "~?" as the test.' },
      {
        say: 'These work the same in Google Sheets and Excel. Marks are in column K, kinds of slip in L, rows 2 to 21.',
        board: {
          title: 'Tally and sort',
          lines: [
            '=COUNTIF(K2:K21,"✓")   how many rows were right',
            '=COUNTIF(L2:L21,"hidden")   how many hidden-letter slips',
            'Sort by the root column: Data > Sort range',
            'Your sorted log is now a dictionary of your own',
            'The commonest slip is the habit to fix first',
          ],
        },
      },
      {
        solve: {
          title: 'Count the fixed rows',
          prompt: 'After the audit, the 20 rows are marked 14 ✓, 5 ✎ and 1 ?. What percent of the rows were fixed (marked ✎)?',
          answer: 25,
          unit: '%',
          hints: [
            'The share is fixed rows divided by all rows.',
            'That is 5 ÷ 20.',
            '5 ÷ 20 is 0.25, which is 25%.',
          ],
          solution: '=COUNTIF(K2:K21,"✎")/COUNTA(A2:A21) gives 5/20 = 0.25, which is 25%.',
          after: 'A quarter fixed is a healthy sign: you were checking, not copying.',
        },
      },
      { say: 'A second pair of eyes now. Ask a real person: a classmate, a teacher, someone who reads Arabic. Send five rows and one clear question, not the log.' },
      {
        check: {
          ask: 'What is the best way to ask a native speaker for help with your log?',
          replies: ['Send the whole log and ask them to fix it', 'Wait until the log is perfect', 'Send five specific rows, ask one clear question and thank them'],
          right: 2,
          why: 'Five rows and one clear question respect their time, and are easy to answer. A whole log is a chore. Waiting until it is perfect skips the exact help you want.',
        },
      },
      { say: 'Now make the sheet easier to use. A few small changes turn a pile of rows into something you can show with pride.' },
      {
        say: 'Each of these is a menu item in Google Sheets or Excel. Make three today.',
        board: {
          title: 'Making the sheet easier to use',
          lines: [
            'Freeze the header row so it stays on screen',
            'Conditional formatting: colour the ✎ rows',
            'A filter: show only the low-confidence rows',
            'Column widths: wide for the text, wider for notes',
            'A Read Me tab: purpose, sources, dates, how to read it',
          ],
        },
      },
      { say: 'Finally, change one habit. Pick your commonest slip and write one rule against it. For example: “Before I accept a root, I say its other forms.”' },
      {
        lab: {
          title: 'The audit at the coffee corner',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil is pouring, and she has agreed to look over a few rows of your audit with you.',
          steps: [
            {
              do: 'Row 4: guess “visitors,” root ز و ر; dictionary agrees',
              ask: 'Which mark goes in column K?',
              replies: ['✓', '✎', '?'],
              right: 0,
              why: 'Your guess and the dictionary agree, so the row is right: ✓. The ✎ is for a row you had to fix, and ? is for one you could not settle.',
            },
            {
              do: 'Row 9: your root for مقالة was م ق ل; dictionary: ق و ل',
              ask: 'What mark and which kind of slip?',
              replies: ['✓: no slip', '✎: root slip, took the pattern م as a root letter', '?: a context slip'],
              right: 1,
              why: 'You took the pattern م for a root letter, and so missed the hidden و. You fixed it, so ✎. It is a good catch, and a good row to learn from.',
            },
            {
              do: 'Row 12: a dialect word, and no dictionary entry',
              ask: 'What is the honest mark?',
              replies: ['✓', '✎', '?'],
              right: 2,
              why: 'You cannot settle it yourself. Mark it ? with a dialect note, and save it for a person who speaks that dialect. Guessing would put a false ✓ in your log.',
            },
            { do: 'Tell Umm Khalil your commonest slip', see: 'You say: hidden letters. She smiles and pours a little coffee. “Everyone’s first slip,” she says. “Say the other forms of the word aloud. Your ear catches what your eye misses.”' },
          ],
          record: 'Write your commonest slip and one rule you will follow against it.',
          after: 'You audited like an editor and found a habit to fix. That is real improvement.',
        },
      },
      {
        code: {
          title: 'Your habit rule',
          kind: 'write',
          prompt: 'Write 30 to 80 words: name your commonest slip, give one example row from your log, and state the rule you will follow from now on.',
          starter: 'I made some mistakes.',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Names a kind of slip: peel, root, hidden letter, number or context', uses: 'peel|root|hidden|number|context|plural' },
            { name: 'Gives an example, such as a row or a word', uses: 'example|row|word' },
            { name: 'States a rule for next time', uses: 'rule|from now on|next time|before I|I will' },
          ],
          hints: [
            'Say which of the five kinds of slip you made most, in plain words.',
            'Give one example: a row number or a word from your log.',
            'End with a rule that starts “Before I…” or “From now on…”',
          ],
          solution: 'My commonest slip is the hidden letter. For example, in row 9 I read the alif of مقالة as a root letter and missed the و. From now on, before I accept a root, I will say the word’s other forms aloud, and I will check the root in the dictionary before I trust it.',
          review: 'The professor looks for a named kind of slip, a concrete example from the log, and a rule specific enough to follow (what to do, and when).',
          after: 'A specific rule you can follow. That is how habits change.',
        },
      },
      { phrase: { text: 'أَنَا أُرَاجِع عَمَلِي', say: 'anā urājiʿ ʿamalī · a-NAA u-RAA-jiʿ ʿa-ma-LEE', means: 'I am reviewing my work' } },
      { phrase: { text: 'عِنْدِي خَمْسَة أَخْطَاء', say: 'ʿindī khamsa akhṭāʾ · ʿin-DEE KHAM-sa akh-ṬAAʾ', means: 'I have five mistakes' } },
      { phrase: { text: 'صَحَّحْتُ الْجَذْر', say: 'ṣaḥḥaḥtu l-jadhr · ṣaḥ-ḥaḥ-TU l-JADHR', means: 'I corrected the root' } },
      { phrase: { text: 'مِنْ فَضْلِك، رَاجِعْ خَمْسَة أَسْطُر', say: 'min faḍlik, rājiʿ khamsa asṭur · min FAD-lik, RAA-jiʿ KHAM-sa AS-ṭur', means: 'Please check five lines' } },
      { speak: { text: 'أَنَا أُرَاجِع عَمَلِي', say: 'anā urājiʿ ʿamalī · a-NAA u-RAA-jiʿ ʿa-ma-LEE', means: 'I am reviewing my work' } },
      { speak: { text: 'عِنْدِي خَمْسَة أَخْطَاء', say: 'ʿindī khamsa akhṭāʾ · ʿin-DEE KHAM-sa akh-ṬAAʾ', means: 'I have five mistakes' } },
      { speak: { text: 'مِنْ فَضْلِك، رَاجِعْ خَمْسَة أَسْطُر', say: 'min faḍlik, rājiʿ khamsa asṭur · min FAD-lik, RAA-jiʿ KHAM-sa AS-ṭur', means: 'Please check five lines' } },
      { translate: { ask: 'Write in Arabic or romanization: “I corrected the root.”', accept: [...arabic('صححت الجذر'), ...roman('ṣaḥḥaḥtu {a|}l-jadhr')], hint: 'the Form II past with ـت, then “the root”' } },
      { translate: { ask: 'Write in Arabic or romanization: “I have five mistakes.”', accept: [...arabic('عندي خمسة أخطاء'), ...roman('ʿindī khamsa akhṭāʾ')], hint: 'ʿindī, then five with ة and the plural of خطأ' } },
      {
        listen: {
          text: 'صَحَّحْتُ الْجَذْر',
          ask: 'What did the speaker do?',
          replies: ['Corrected the root', 'Wrote the root', 'Looked up the root'],
          right: 0,
          why: 'صحّحت is Form II, “made correct”: I corrected. Wrote would be كتبت, and looked up would use بحثت.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you audit your own log, and what do you do with what you find?',
          look: ['mark', 'slip', 'count', 'rule', 'person'],
          model: 'I mark every row right, fixed or unsure, and name the kind of slip. I count each kind with a formula, pick the commonest as my habit to fix, and write a rule against it. I send five unsure rows to a real person to check.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last lesson: finish, show and use what you made, on a résumé, in an interview, and as the start of what you read next.' },
    ],
    recap: [
      'Audit every row with one mark: ✓ right, ✎ fixed, ? unsure. Count the marks with COUNTIF.',
      'Five kinds of slip: peel, root, hidden letter, number and context. The commonest is your habit to fix.',
      'Ask a real person to check five specific rows, not the whole log, and thank them.',
      'Make the sheet easy to use: a frozen header, formatting, a filter and a Read Me tab. Sort by root and your log becomes a dictionary of your own.',
    ],
    words: [
      { term: 'مُرَاجَعَة (murājaʿa)', means: 'review, revision', say: 'mu-raa-JA-ʿa' },
      { term: 'خَطَأ / أَخْطَاء (khaṭaʾ / akhṭāʾ)', means: 'mistake / mistakes', say: 'KHA-ṭaʾ / akh-ṬAAʾ' },
      { term: 'صَحَّحَ (ṣaḥḥaḥa)', means: 'he corrected', say: 'ṢAḤ-ḥa-ḥa' },
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct, right', say: 'ṣa-HEEH' },
      { term: 'عَادَة (ʿāda)', means: 'habit', say: 'ʿAA-da' },
      { term: 'قَاعِدَة (qāʿida)', means: 'rule', say: 'QAA-ʿi-da' },
      { term: 'سَطْر / أَسْطُر (saṭr / asṭur)', means: 'line / lines', say: 'SAṬR / AS-ṭur' },
      { term: 'مُسَاعَدَة (musāʿada)', means: 'help', say: 'mu-saa-ʿA-da' },
      { term: 'رَاجَعَ (rājaʿa)', means: 'he reviewed, he checked', say: 'RAA-ja-ʿa' },
      { term: 'عَمَل (ʿamal)', means: 'work', say: 'ʿA-mal' },
    ],
    homework: {
      deed: 'Finish rows 13 to 20, audit the whole log and ask one person to check five rows',
      how: '1. Finish rows 13 to 20 with the same five moves, guessing before you look. 2. Add column K (the mark ✓, ✎ or ?) and L (the kind of slip), after your note column J, and mark all 20 rows. 3. Count each mark with COUNTIF and name your commonest slip. 4. Send five rows and one clear question to a classmate, a teacher or an Arabic speaker you know, and thank them. 5. Write your rule against your commonest slip.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab301-16',
    title: 'Project: finish, show and use your reading log',
    minutes: 14,
    goals: [
      'Make a one-page guide and a 60-second recording from your log',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to read and learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of ARAB 301. The log is built and checked. Today you finish it, show it, and decide what to do with what it taught you.',
        board: {
          title: 'The finish line',
          lines: [
            'Three things to make: a guide, a recording, a message',
            'Then: how to name it on a résumé and in an interview',
            'And: what to read and learn next',
            'Finished beats perfect. Show it to one real person',
          ],
        },
      },
      { say: 'First, the one-page guide, “How I read Arabic with no vowel marks.” It is the log boiled down to what you would tell a friend.' },
      {
        say: 'Keep it to one page. A reader should find your method, proof from your log and your own best advice.',
        board: {
          title: 'The one-page guide',
          lines: [
            'Title: How I read Arabic with no vowel marks',
            'The five moves, in my own words',
            'Three examples from my log: text, root, pattern, meaning',
            'My commonest slip and my rule for it',
            'Sources and dates at the bottom',
          ],
        },
      },
      { say: 'Next, the recording. On your phone, record yourself reading three entries aloud and saying what each means. Sixty seconds. Listen once, and keep it.' },
      {
        check: {
          ask: 'Which makes the best 60-second recording for your log?',
          replies: ['Read one entry five times', 'Read the whole article', 'Read three entries aloud and say what each one means'],
          right: 2,
          why: 'Three entries show range, and saying the meaning shows you understood what you read. One entry five times shows little, and a whole article will not fit in a minute.',
        },
      },
      { say: 'Now what to call it. A résumé line is short, true and specific: what you did, how many, how you checked. Never claim a level you have not shown.' },
      {
        say: 'Compare these. Strong lines say what you built and proved. They never say “fluent” unless a test or a teacher has said so.',
        board: {
          title: 'Résumé lines, honest and strong',
          lines: [
            'Built a log of 20 real Arabic texts: news, signs, forms',
            'Identified roots and patterns; checked each in a dictionary',
            'Tracked my error types and fixed my commonest slip',
            'Not: “fluent in Arabic” or “native-level reader”',
            'Say what you can do: reads headlines with a dictionary',
          ],
        },
      },
      { say: 'If someone asks your level, describe what you can do. For an official level, take a test such as the ACTFL reading proficiency test.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong for this project?',
          replies: ['Fluent reader of Arabic', 'Built a 20-text Arabic reading log, each root checked in a dictionary', 'Translated 20 articles professionally'],
          right: 1,
          why: 'The middle line says what you built, how many, and how you checked, and every word is true. “Fluent” has not been tested, and “professionally” is a claim you cannot support.',
        },
      },
      { say: 'In an interview, tell the project as a thirty-second story. A problem, what you did, what happened, proof, and what is next.' },
      {
        say: 'Practice it aloud once, in these five beats. Then it is ready whenever someone asks, “Tell me about something you built.”',
        board: {
          title: 'Tell it in 30 seconds',
          lines: [
            'Problem: Arabic print hides the vowels',
            'What I did: a 20-row log, each row peeled and checked',
            'What happened: I found my commonest slip, hidden letters',
            'Proof: I can show the log or read a line aloud',
            'Next: ARAB 302 and a short article every day',
          ],
        },
      },
      { say: 'To share the log, export a PDF: in Google Sheets, File, then Download, then PDF. Remove private notes first, and share only with people you choose.' },
      {
        say: 'And then keep going. A skill you stop using fades. Here is a simple plan for the next months.',
        board: {
          title: 'What next',
          lines: [
            'ARAB 302: spoken Arabic and culture, next in this room',
            'A short article a day, five minutes, with the five moves',
            'Grow the log from 20 rows to 50',
            'Pick one dialect and listen to it',
            'Ask a native speaker to read your log once a month',
          ],
        },
      },
      {
        solve: {
          title: 'How long to fifty?',
          prompt: 'Your log has 20 rows. You add 3 new rows every week. How many weeks until it holds 50 rows?',
          answer: 10,
          unit: 'weeks',
          hints: [
            'How many rows do you still need? Subtract 20 from 50.',
            'You need 30 more rows.',
            '30 rows at 3 a week is 10 weeks.',
          ],
          solution: '50 − 20 = 30 rows still needed. 30 ÷ 3 = 10 weeks.',
          after: 'Ten small weeks. That is how long a real habit takes to show.',
        },
      },
      {
        lab: {
          title: 'Showing your log to Umm Khalil',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has poured a little cardamom coffee and wants to hear about your log. Tell her honestly.',
          steps: [
            {
              do: 'Tell Umm Khalil about your project',
              ask: 'Which sentence describes it best?',
              replies: ['I know all of Arabic now', 'I read twenty real texts, checked every root and fixed my mistakes', 'I translated twenty articles perfectly'],
              right: 1,
              why: 'The second says exactly what you did, how many, and how you checked. The other two claim more than a log can show.',
            },
            { do: 'Read one row aloud for her', see: 'You read it slowly: iftitāḥ maktaba jadīda fī l-madīna. Umm Khalil nods at each word. “You read without a vowel and you say it right,” she says.' },
            {
              do: 'Answer her question: “What is your level?”',
              ask: 'What is the best honest reply?',
              replies: ['Fluent', 'I can read headlines and short notices with a dictionary', 'I do not know any Arabic'],
              right: 1,
              why: 'It says what you can actually do, and invites more. “Fluent” is untested, and saying you know nothing hides real work.',
            },
            { do: 'Accept the coffee', see: 'You take the tiny cup. She refills it twice. When you tilt it gently from side to side, she laughs and takes the pot away: you have said “enough” the right way.' },
          ],
          record: 'Write one sentence about your log that is true and could go on a résumé.',
          after: 'You told it honestly. That is the habit that will carry your Arabic and your career.',
        },
      },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'Write two or three résumé bullets (about 25 to 70 words in all) about your reading log. Say what you built, how many texts, and how you checked them. Do not claim a level you have not proved.',
          starter: 'Fluent in Arabic.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Mentions Arabic', uses: 'Arabic' },
            { name: 'Gives the number of texts: 20 or twenty', uses: '\\b(20|twenty)\\b', flags: 'i' },
            { name: 'Says how you checked: dictionary or checked or verified', uses: 'dictionary|checked|verified' },
            { name: 'Does not claim fluent or native', lacks: 'fluent|native' },
          ],
          hints: [
            'Start with a verb: Built, Created, Compiled.',
            'Say what and how many: a log of 20 real Arabic texts.',
            'Say how you checked: each root verified in a dictionary. Do not write “fluent.”',
          ],
          solution: 'Built a log of 20 real Arabic texts (news headlines, signs, forms and article sentences). Identified the root and pattern of each word and checked every one in a dictionary. Tracked my error types, found my commonest slip, and wrote a rule to fix it. Can read headlines and short notices with a dictionary.',
          review: 'The professor looks for action verbs, concrete numbers (20 texts), a stated way of checking (dictionary), and honest wording about level with no claim of fluency.',
          after: 'True, specific and strong. A hiring manager can ask about every word of it.',
        },
      },
      { phrase: { text: 'أَنَا أَقْرَأ الْعَرَبِيَّة بِمُعْجَم', say: 'anā aqraʾ al-ʿarabiyya bi-muʿjam · a-NAA aq-RAʾ al-ʿa-ra-BEE-ya bi-MUʿ-jam', means: 'I read Arabic with a dictionary' } },
      { phrase: { text: 'هَذَا سِجِلّ الْقِرَاءَة الْخَاصّ بِي', say: 'hādhā sijill al-qirāʾa al-khāṣṣ bī · HAA-dhaa si-JILL al-qi-RAA-ʾa al-KHAAṢṢ bee', means: 'This is my own reading log' } },
      { phrase: { text: 'شُكْرًا عَلَى الْقَهْوَة', say: 'shukran ʿalā l-qahwa · SHUK-ran ʿa-LAA l-QAH-wa', means: 'Thank you for the coffee' } },
      { phrase: { text: 'سَأَقْرَأ جَرِيدَة كُلّ يَوْم', say: 'sa-aqraʾ jarīda kull yawm · sa-aq-RAʾ ja-REE-da KULL yawm', means: 'I will read a newspaper every day' } },
      { speak: { text: 'أَنَا أَقْرَأ الْعَرَبِيَّة بِمُعْجَم', say: 'anā aqraʾ al-ʿarabiyya bi-muʿjam · a-NAA aq-RAʾ al-ʿa-ra-BEE-ya bi-MUʿ-jam', means: 'I read Arabic with a dictionary' } },
      { speak: { text: 'هَذَا سِجِلّ الْقِرَاءَة الْخَاصّ بِي', say: 'hādhā sijill al-qirāʾa al-khāṣṣ bī · HAA-dhaa si-JILL al-qi-RAA-ʾa al-KHAAṢṢ bee', means: 'This is my own reading log' } },
      { speak: { text: 'شُكْرًا عَلَى الْقَهْوَة', say: 'shukran ʿalā l-qahwa · SHUK-ran ʿa-LAA l-QAH-wa', means: 'Thank you for the coffee' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is my reading log.”', accept: [...arabic('هذا سجل القراءة الخاص بي', 'هذا سجل قراءتي', 'هذا سجلي'), ...roman('hādhā sijill {a|}l-qirāʾa {a|}l-khāṣṣ bī', 'hādhā sijill qirāʾatī', 'hādhā sijillī')], hint: 'this, then the log of reading, “my own”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you for the coffee.”', accept: [...arabic('شكرا على القهوة'), ...roman('shukran ʿalā {a|}l-qahwa')], hint: 'shukran, then “for” (ʿalā) and the coffee' } },
      {
        listen: {
          text: 'أَنَا أَقْرَأ الْعَرَبِيَّة بِمُعْجَم',
          ask: 'How does the speaker read Arabic?',
          replies: ['Without a dictionary', 'With a dictionary', 'Only aloud'],
          right: 1,
          why: 'بمعجم is بـ, “with,” and معجم, “a dictionary.” “Without” would be بدون معجم.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you describe your reading log to an employer, honestly, in thirty seconds?',
          look: ['problem', 'twenty', 'checked', 'proof', 'next'],
          model: 'Arabic print hides the vowels, so I built a log of twenty real texts, peeling each word, finding its root and pattern, and checking every one in a dictionary. I found my commonest slip and fixed it. I can show the log or read a line aloud, and I plan to keep reading daily.',
        },
      },
      { pause: PAUSE },
      { say: 'That is ARAB 301, and the log is yours. Keep adding to it. Next in this room is ARAB 302, where Arabic stops being written and starts being spoken.' },
    ],
    recap: [
      'Finish the project with a one-page guide, a 60-second recording of three entries, and a message sent to one real person.',
      'A résumé line says what you built, how many, and how you checked it. Never claim fluency a test has not shown; say what you can do.',
      'Tell the project as a thirty-second story: the problem, what you did, what happened, the proof, and what is next.',
      'Keep going: a short article a day, a log grown from 20 rows to 50, one dialect to listen to, and a native speaker to check it.',
    ],
    words: [
      { term: 'سِيرَة ذَاتِيَّة (sīra dhātiyya)', means: 'résumé, CV', say: 'SEE-ra dhaa-TIY-ya' },
      { term: 'مَلَفّ (malaff)', means: 'file, portfolio', say: 'ma-LAFF' },
      { term: 'تَسْجِيل (tasjīl)', means: 'recording', say: 'tas-JEEL' },
      { term: 'مُقَابَلَة (muqābala)', means: 'interview, meeting', say: 'mu-qaa-BA-la' },
      { term: 'مُسْتَوًى (mustawan)', means: 'level', say: 'mus-ta-WAN' },
      { term: 'خِبْرَة (khibra)', means: 'experience', say: 'KHIB-ra' },
      { term: 'مَهَارَة (mahāra)', means: 'skill', say: 'ma-HAA-ra' },
      { term: 'خُلَاصَة (khulāṣa)', means: 'summary, essence', say: 'khu-LAA-ṣa' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
      { term: 'قِرَاءَة (qirāʾa)', means: 'reading', say: 'qi-RAA-ʾa' },
    ],
    homework: {
      deed: 'Finish the guide and the recording, and send them to one person',
      how: '1. Write your one-page guide, “How I read Arabic with no vowel marks”: your five moves, three examples from the log, your commonest slip and rule, and your sources. Save it as a PDF. 2. Record a 60-second voice memo reading three entries aloud and saying what each means. 3. Send the guide, and the recording if you are comfortable, to one person with a short message. 4. Write two honest résumé bullets about the project and your 30-second story.',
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
  {
    ask: 'You see وبمكتبتنا. Peel و, ب and the ending نا (“our”). Which root is left?',
    replies: ['ك ت ن', 'م ك ت', 'ك ت ب', 'ب ك ت'],
    right: 2,
    why: 'The ة of مكتبة turns into ت before the ending, and the م is the place pattern. What remains is ك ت ب, the root of writing: “and in our library.”',
  },
  {
    ask: 'The word أسئلة (“questions”) is a broken plural. Which root do you look under in the dictionary?',
    replies: ['أ س ل', 'ل ا س', 'س ل ل', 'س أ ل'],
    right: 3,
    why: 'The shape أفعلة is a plural of سؤال, “a question,” built on س أ ل, “ask.” The hamza is a root letter here, not a pattern letter, so it goes in the root.',
  },
  {
    ask: 'The page says كتابا الطالب جديدان. How many books is that?',
    replies: ['One', 'Many', 'Three', 'Two'],
    right: 3,
    why: 'The ـا ending with no ن before the owner is a dual in a two-word phrase: the student’s two books. جديدان, a dual describing word, agrees.',
  },
  {
    ask: 'Which one is correct for “five cars”? (سيارة is feminine.)',
    replies: ['خمسة سيارات', 'خمس سيارات', 'خمسة سيارة', 'خمس سيارة'],
    right: 1,
    why: 'From three to ten the number takes the opposite gender: a feminine thing, no ة, so خمس. And the thing counted is plural: سيارات, not singular.',
  },
  {
    ask: 'The page says يستخدم الموظفون برنامجا جديدا. What do the letters يست at the front of the verb show?',
    replies: ['A plural noun', 'Form V, “learn”', 'Form X, “use”', 'Form II, “teach”'],
    right: 2,
    why: 'يست is يـ, “he,” plus the ست of Form X. The verb is yastakhdim: they use. Form V would show يت, and Form II shows no letters at all.',
  },
  {
    ask: 'A headline opens with إغلاق. What kind of word is it, and what does it say?',
    replies: ['A noun of action: closing', 'A place: a closet', 'A doer: one who closes', 'A past verb: he closed'],
    right: 0,
    why: 'The ا in front and the long ā before the last letter mark a noun of action of Form IV: ighlāq, “closing.” The doer would be غالق, and the past verb أغلق.',
  },
  {
    ask: 'You tagged 4 of 10 customer reviews as negative. How do you report it to the owner?',
    replies: ['Most customers are unhappy', 'Forty percent of all customers are unhappy', 'The customers hate the café', 'In these 10 reviews, 4 were negative; ten is too few to speak for all customers'],
    right: 3,
    why: 'A sample of ten shows a hint, not a trend. Say what you counted, in the sample, and what the sample cannot show. The others claim far more than ten reviews can support.',
  },
  {
    ask: 'A neighbor asks you to translate her lease so she can sign tonight. What is the honest reply?',
    replies: ['It is a normal lease, you can sign', 'I can read the headings, but for signing you need a certified translator', 'I will guess the money parts and tell you', 'Translating it all myself would be easy'],
    right: 1,
    why: 'A beginner reads headings, not clauses. Offer that, say what you cannot do, and name who can: a certified translator. Guessing at money or legal terms can cost her real money.',
  },
  {
    ask: 'After auditing your log, 4 of 20 rows were marked ✎ (fixed). What percent of the rows were fixed?',
    replies: ['20%', '4%', '40%', '80%'],
    right: 0,
    why: '4 ÷ 20 = 0.20, which is 20%. Dividing the fixed rows by all the rows gives the share. (80% is the share that were not fixed.)',
  },
  {
    ask: 'Which line would you honestly put on a résumé about your reading-log project?',
    replies: ['Fluent reader of Arabic', 'Translated twenty articles professionally', 'Built a 20-text Arabic reading log, each root checked in a dictionary', 'Native-level Arabic reader'],
    right: 2,
    why: 'It says what you built, how many, and how you checked, and every word is true. “Fluent” and “native-level” have not been tested, and “professionally” is a claim you cannot support.',
  },
];
