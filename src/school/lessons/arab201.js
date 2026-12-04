// ARAB 201 — Telling Stories in Arabic (the past). Professor Idris Zaytoun, the Majlis Room
// in the Jasmine Court. The fifth Arabic class: the three-letter ROOT (ك ت ب: كِتَاب, كَاتِب,
// مَكْتَب, مَكْتَبَة; د ر س; ع ل م; the مَـ "place" pattern in words already known — مَطْعَم,
// مَخْبَز, مَطَار), the sound past tense (the HE form is the stem: كَتَبَ, كَتَبَتْ; the endings
// ـْتُ ـْتَ ـْتِ ـْنَا), verb-first sentences, كَانَ (كُنْتُ, كُنْتَ, كَانَ, كَانَتْ, كُنَّا) with the
// describing word in -an, past negation with لَمْ + the short (jussive) present, لَمْ يَكُنْ, and
// the order words أَوَّلًا ثُمَّ بَعْد ذَلِك أَخِيرًا عِنْدَمَا لِأَنَّ (+ a noun or an ending).
// Modern Standard Arabic, as in ARAB 101–104: said the way people speak it, the short case
// endings at the ends of words left off (pausal form). Kept on purpose: the -an of a describing
// word after كَانَ / لَمْ يَكُنْ (written ـًا, as in غَدًا). Avoided on purpose, so that no sentence
// needs a linking vowel: a "she" verb or a لَمْ-verb straight before an ال word (katabati l-…).
// Romanization: ā ī ū long vowels, ḥ ṣ ḍ ṭ ẓ the throat and heavy letters, ʿ the ʿayn, ʾ the
// hamza. The shape of a lesson is in ./index.js.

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
// the Arabic as a keyboard may give it, letter by letter (so a half-hamzated answer counts too):
// ة typed as ه, a hamzated alif typed bare, ى typed as ي
const LOOSE = (c) => (c === 'ة' ? [c, 'ه'] : /[أإآ]/.test(c) ? [c, 'ا'] : c === 'ى' ? [c, 'ي'] : [c]);
const arabic = (...texts) => [...new Set(texts.flatMap((t) => [...t].reduce((all, c) => all.flatMap((s) => LOOSE(c).map((x) => s + x)), [''])))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab201-1',
    title: 'Three-letter roots: ك ت ب gives كتب, كتاب, كاتب, مكتبة',
    minutes: 13,
    goals: [
      'See the three-letter root inside a word, such as ك ت ب in مَكْتَبَة',
      'Tell the doer (كَاتِب) and the place (مَكْتَب) patterns apart',
      'Guess the meaning of a new word from its root and its pattern',
    ],
    steps: [
      {
        say: 'مَرْحَبًا, and welcome to ARAB 201. Today you learn the secret of Arabic vocabulary. It is called the root.',
        board: {
          title: 'ARAB 201 · One root, a family',
          lines: [
            'ك ت ب   k-t-b — the idea of writing',
            'كِتَاب   kitāb — book',
            'كَاتِب   kātib — writer',
            'مَكْتَب   maktab — office, desk',
            'مَكْتَبَة   maktaba — library, bookshop',
          ],
        },
      },
      { say: 'Look at those four words. They mean different things, yet they all share three letters in the same order: ك ت ب. That trio is a root.' },
      { say: 'A root is a skeleton of three consonants that carries one idea. For ك ت ب it is writing, and كَتَبَ is “he wrote.” Extra letters make more words.' },
      { phrase: { text: 'كِتَاب', say: 'kitāb · ki-TAAB', means: 'book' } },
      { phrase: { text: 'كَاتِب', say: 'kātib · KAA-tib', means: 'writer' } },
      { phrase: { text: 'مَكْتَب', say: 'maktab · MAK-tab', means: 'office, desk' } },
      { phrase: { text: 'مَكْتَبَة', say: 'maktaba · MAK-ta-ba', means: 'library, bookshop' } },
      { say: 'Careful with the last two. مَكْتَب is an office or a desk. مَكْتَبَة is a library, and also a bookshop. Context tells you which.' },
      {
        say: 'The extra letters follow patterns, and a pattern tells you the job of the word. كَاتِب is the doer. مَكْتَب, with مَـ in front, is the place.',
        board: {
          title: 'Patterns of ك ت ب',
          lines: [
            'كَاتِب   kātib — the doer, one who writes',
            'مَكْتَب   maktab — the place of writing',
            'كِتَاب   kitāb — the thing written',
            'مَكْتُوب   maktūb — written',
          ],
        },
      },
      { speak: { text: 'كِتَاب', say: 'kitāb · ki-TAAB', means: 'book' } },
      { speak: { text: 'مَكْتَب', say: 'maktab · MAK-tab', means: 'office, desk' } },
      {
        say: 'Here is a second root: د ر س, the idea of studying. دَرَسَ is “he studied.” دَرْس is a lesson. مَدْرَسَة is a school, the place of study.',
        board: {
          title: 'The root د ر س — studying',
          lines: [
            'دَرَسَ   darasa — he studied',
            'دَرْس   dars — a lesson',
            'مَدْرَسَة   madrasa — a school, the place of study',
          ],
        },
      },
      { speak: { text: 'مَدْرَسَة', say: 'madrasa · MAD-ra-sa', means: 'school' } },
      { speak: { text: 'دَرْس', say: 'dars · DARS', means: 'a lesson' } },
      { say: 'You know more roots than you think. مُعَلِّم, teacher, from ARAB 102, grows from ع ل م, the idea of knowing. عِلْم is knowledge, or science.' },
      {
        say: 'Look back at ARAB 102 and 104. مَطْعَم, مَخْبَز and مَطَار all start with مَـ, and all are places. The root says what happens there.',
        board: {
          title: 'Places with مَـ',
          lines: [
            'مَطْعَم   place of food (ط ع م): restaurant',
            'مَخْبَز   place of bread (خ ب ز): bakery',
            'مَطْبَخ   place of cooking (ط ب خ): kitchen',
            'مَطَار   place of flying (ط ي ر): airport',
          ],
        },
      },
      {
        say: 'To find a root, strip the extras: مَـ in front, ة at the end, long vowels like ا. The three solid consonants left over are the root.',
        board: {
          title: 'Finding the root',
          lines: [
            'مَكْتَبَة → drop مَـ and ـة → ك ت ب',
            'كَاتِب → drop the ا → ك ت ب',
            'مَدْرَسَة → drop مَـ and ـة → د ر س',
          ],
        },
      },
      { say: 'A few roots hide a و or a ي inside, like ط ي ر. Those bend a little. Do not worry about them yet. You will meet them as they come.' },
      { say: 'Root-guessing is a tool, not a law. It gives you a good guess about a new word, and the dictionary has the last word. A good guess is already a lot.' },
      {
        check: {
          ask: 'Which word does NOT belong to the root د ر س (studying)?',
          replies: ['مَدْرَسَة', 'دَرْس', 'مَكْتَبَة'],
          right: 2,
          why: 'مَكْتَبَة is built on ك ت ب, writing. مَدْرَسَة and دَرْس both keep د ر س.',
        },
      },
      {
        check: {
          ask: 'You meet مَطْبَخ and know طَبَخَ means “he cooked.” What is a مَطْبَخ most likely to be?',
          replies: ['A kitchen, the place of cooking', 'A cook, the doer', 'A cookbook'],
          right: 0,
          why: 'The مَـ pattern names a place, so it is the place of cooking: a kitchen. A cook is a doer, and that is another pattern.',
        },
      },
      {
        lab: {
          title: 'The root tree',
          at: 0,
          intro: 'Come to the demonstration table. The root tree stands here. One trunk of three letters, and a whole family of words hanging from it.',
          steps: [
            { do: 'Look at the root tree', see: 'The trunk says ك ت ب. Four branches hang from it: كِتَاب, كَاتِب, مَكْتَب and مَكْتَبَة. Every one of them has to do with writing.' },
            {
              do: 'Strip a word to its root',
              ask: 'Take the word مَكْتَبَة. Which three letters are its root?',
              replies: ['م ك ت', 'ك ت ب', 'ت ب ة'],
              right: 1,
              why: 'Drop the مَـ in front and the ة at the end. The three solid letters left are ك ت ب.',
            },
            {
              do: 'Read a new card: دَرَسَ',
              ask: 'The card says دَرَسَ, he studied. What would you guess مَدْرَسَة is?',
              replies: ['A student', 'A lesson', 'A school, the place of study'],
              right: 2,
              why: 'The مَـ pattern marks a place, and the root is د ر س: the place of study. A lesson is دَرْس.',
            },
            {
              do: 'Pick a card from another root',
              ask: 'The card says ع ل م, knowing. Which word you already know belongs to this root?',
              replies: ['مُعَلِّم, teacher', 'مَطْعَم, restaurant', 'مَخْبَز, bakery'],
              right: 0,
              why: 'مُعَلِّم, teacher, is one who makes others know. The other two come from ط ع م and خ ب ز.',
            },
          ],
          record: 'Choose one root (ك ت ب, د ر س, ع ل م or ط ع م) and write four words from its family.',
          after: 'That is the whole trick. One root, and you can read a dozen words.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “school”', accept: [...arabic('مدرسة'), ...roman('madrasa{|h}')], hint: 'the place of study' } },
      { translate: { ask: 'Write in Arabic or romanization: “office”', accept: [...arabic('مكتب'), ...roman('maktab')], hint: 'the place of writing, no ة' } },
      {
        listen: {
          text: 'مَكْتَبَة',
          ask: 'You hear one word. What place is it?',
          replies: ['A school', 'An office', 'A library or bookshop'],
          right: 2,
          why: 'Maktaba, with the ة at the end, is a library or bookshop. Maktab, without it, is an office.',
        },
      },
      {
        note: {
          prompt: 'Write the root ك ت ب and four words from its family, with what each means. Then do the same for another root.',
          example: 'ك ت ب: كِتَاب book, كَاتِب writer, مَكْتَب office, مَكْتَبَة library.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you will put roots to work in the past tense: كَتَبْتُ, I wrote. Same three letters, a new ending. Good work today.' },
    ],
    recap: [
      'Most Arabic words grow from a root of three consonants, such as ك ت ب, the idea of writing.',
      'Patterns tell the job: كَاتِب is the doer, مَكْتَب and مَكْتَبَة the place, كِتَاب the thing.',
      'To find a root, drop the extras (مَـ, ة, long vowels) and keep the three solid letters.',
      'A root gives a good guess at a new word: مَطْبَخ is the place of cooking, so a kitchen.',
    ],
    words: [
      { term: 'كَتَبَ (kataba)', means: 'he wrote', say: 'KA-ta-ba' },
      { term: 'كِتَاب (kitāb)', means: 'book', say: 'ki-TAAB' },
      { term: 'كَاتِب (kātib)', means: 'writer', say: 'KAA-tib' },
      { term: 'مَكْتَب (maktab)', means: 'office, desk', say: 'MAK-tab' },
      { term: 'مَكْتَبَة (maktaba)', means: 'library, bookshop', say: 'MAK-ta-ba' },
      { term: 'دَرَسَ (darasa)', means: 'he studied', say: 'DA-ra-sa' },
      { term: 'دَرْس (dars)', means: 'a lesson', say: 'DARS' },
      { term: 'مَدْرَسَة (madrasa)', means: 'school', say: 'MAD-ra-sa' },
      { term: 'مُعَلِّم (muʿallim)', means: 'teacher', say: 'mu-ʿAL-lim' },
      { term: 'عِلْم (ʿilm)', means: 'knowledge, science', say: 'ʿILM' },
      { term: 'مَطْبَخ (maṭbakh)', means: 'kitchen', say: 'MAT-bakh' },
      { term: 'طَبَخَ (ṭabakha)', means: 'he cooked', say: 'TA-ba-kha' },
    ],
    homework: {
      deed: 'Hunt for roots: group ten Arabic words into families',
      how: 'Open a free online Arabic dictionary or the word pages on Wiktionary. Look up ك ت ب, د ر س and ع ل م. Copy ten words from the three families, and under each write its root, its pattern (doer, place or thing) and its meaning.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab201-2',
    title: 'The past tense: كتبتُ, كتبتَ, كتبَ, كتبتْ, كتبنا',
    minutes: 13,
    goals: [
      'Build the past tense for I, you, he, she and we from one stem',
      'Put the verb first, matching the gender of the person',
      'Say what happened with time words like أَمْس, yesterday',
    ],
    steps: [
      {
        say: 'Now to tell what happened. Arabic past verbs change at the END, and the ending tells you who did it.',
        board: {
          title: 'ARAB 201 · The past',
          lines: [
            'كَتَبَ   kataba — he wrote',
            'كَتَبَتْ   katabat — she wrote',
            'كَتَبْتُ   katabtu — I wrote',
            'كَتَبْنَا   katabnā — we wrote',
          ],
        },
      },
      { say: 'The base form is the HE form: كَتَبَ, he wrote. Dictionaries list verbs that way. Every other form is that stem plus an ending.' },
      { phrase: { text: 'كَتَبْتُ الرِّسَالَة', say: 'katabtu r-risāla · KA-tab-tu r-ri-SAA-la', means: 'I wrote the letter' } },
      {
        say: 'She adds تْ to the stem. For I, you and we, the stem takes a sukun and then the ending: ـْتُ, ـْتَ, ـْتِ and ـْنَا.',
        board: {
          title: 'The endings, verb كَتَبَ',
          lines: [
            'كَتَبَتْ   she — katabat',
            'كَتَبْتُ   I — katabtu',
            'كَتَبْتَ   you (m) — katabta',
            'كَتَبْتِ   you (f) — katabti',
            'كَتَبْنَا   we — katabnā',
          ],
        },
      },
      { say: 'I, you (m) and you (f) differ only in the last short vowel: u, a, i. Written without vowel marks they look the same, so listen and use context.' },
      { speak: { text: 'ذَهَبْتُ إِلَى الْمَدْرَسَة', say: 'dhahabtu ilā l-madrasa · DHA-hab-tu i-LAA l-MAD-ra-sa', means: 'I went to school' } },
      {
        say: 'Let us run new verbs through the same machine. ذَهَبَ went, أَكَلَ ate, شَرِبَ drank, قَرَأَ read, سَافَرَ traveled, and وَصَلَ arrived.',
        board: {
          title: 'Verbs, he form',
          lines: [
            'ذَهَبَ   dhahaba — he went',
            'أَكَلَ   akala — he ate',
            'شَرِبَ   shariba — he drank',
            'قَرَأَ   qaraʾa — he read',
            'سَافَرَ   sāfara — he traveled',
          ],
        },
      },
      { phrase: { text: 'أَكَلْتُ الْخُبْز', say: 'akaltu l-khubz · A-kal-tu l-KHUBZ', means: 'I ate the bread' } },
      { phrase: { text: 'شَرِبْنَا الْقَهْوَة', say: 'sharibnā l-qahwa · sha-RIB-naa l-QAH-wa', means: 'We drank the coffee' } },
      { phrase: { text: 'هَلْ قَرَأْتَ الْكِتَاب؟', say: 'hal qaraʾta l-kitāb · hal qa-RAʾ-ta l-ki-TAAB', means: 'Did you read the book? (to a man)' } },
      { phrase: { text: 'وَصَلَ الْقِطَار', say: 'waṣala l-qiṭār · WA-sa-la l-qi-TAAR', means: 'The train arrived' } },
      { say: 'Same machine, same roots. ذَهَبَ is ذ ه ب and أَكَلَ is أ ك ل. Strip the ending and you see three letters, just as in the last lesson.' },
      { say: 'Verb first. In a natural Arabic sentence the verb comes before the person: ذَهَبَ أَحْمَد, “went Ahmad.” Say it that way and you sound at home.' },
      {
        say: 'The verb still matches the gender of the person. One verb, two shapes: ذَهَبَ for Ahmad and ذَهَبَتْ for Layla.',
        board: {
          title: 'Verb first, gender matched',
          lines: [
            'ذَهَبَ أَحْمَد   Ahmad went',
            'ذَهَبَتْ لَيْلَى   Layla went',
            'وَصَلَ الْقِطَار   the train arrived',
            'سَافَرَتْ لَيْلَى   Layla traveled',
          ],
        },
      },
      { say: 'Time words come at the end. أَمْس is yesterday and الْأُسْبُوع الْمَاضِي is last week. Two more verbs to try later: فَتَحَ opened and جَلَسَ sat.' },
      { say: 'Questions use هَلْ, as you know. هَلْ ذَهَبْتَ؟ is “Did you go?” You can answer نَعَم، ذَهَبْتُ, “Yes, I went.”' },
      { say: 'Link two verbs with وَ, and each keeps its own ending: ذَهَبْتُ وَأَكَلْتُ, “I went and I ate.” Two actions, one breath.' },
      { speak: { text: 'أَكَلْنَا التَّمْر', say: 'akalnā t-tamr · a-KAL-naa t-TAMR', means: 'We ate the dates' } },
      { speak: { text: 'وَصَلْتُ أَمْس', say: 'waṣaltu ams · wa-SAL-tu AMS', means: 'I arrived yesterday' } },
      {
        check: {
          ask: 'Which sentence means “we ate the bread”?',
          replies: ['أَكَلْتُ الْخُبْز', 'أَكَلْنَا الْخُبْز', 'أَكَلَ الْخُبْز'],
          right: 1,
          why: 'The ending ـْنَا (-nā) is “we.” ـْتُ would be “I,” and the bare stem أَكَلَ is “he.”',
        },
      },
      {
        check: {
          ask: 'Layla traveled to Cairo. Which verb fits in “___ لَيْلَى إِلَى الْقَاهِرَة”?',
          replies: ['سَافَرَ', 'سَافَرْتُ', 'سَافَرَتْ'],
          right: 2,
          why: 'Layla is a woman, so the verb takes the she ending: سَافَرَتْ. سَافَرَ is for a man, and سَافَرْتُ means “I traveled.”',
        },
      },
      {
        check: {
          ask: 'Written without vowel marks, كتبت could mean…',
          replies: ['I wrote, you wrote, or she wrote', 'Only I wrote', 'Only we wrote'],
          right: 0,
          why: 'Without vowel marks, ـْتُ, ـْتَ, ـْتِ and ـَتْ all show as تـ. The vowels, the voice and the context tell you who.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I went to the library.”', accept: [...arabic('ذهبت إلى المكتبة'), ...roman('dhahabtu ilā al-maktaba{|h}', 'dhahabtu ilā l-maktaba{|h}')], hint: 'dhahab- + the ending for I' } },
      { translate: { ask: 'Write in Arabic or romanization: “We drank the coffee.”', accept: [...arabic('شربنا القهوة'), ...roman('sharibnā al-qahwa{|h}', 'sharibnā l-qahwa{|h}')], hint: 'sharib- + the ending for we' } },
      {
        listen: {
          text: 'سَافَرْنَا أَمْس',
          ask: 'What did you just hear?',
          replies: ['We traveled yesterday', 'I traveled yesterday', 'He will travel tomorrow'],
          right: 0,
          why: 'The ending ـْنَا is “we” and أَمْس is “yesterday.” Together: we traveled yesterday.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does Arabic show who did something in the past? How is that different from English?',
          look: ['ending', 'end', 'suffix', 'stem'],
          model: 'Arabic changes the end of the verb: ـْتُ for I, ـْنَا for we, ـَتْ for she. English keeps “wrote” the same and adds a separate word like I or we.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now say what you did, what we did and what she did. Next, how things were, and what did not happen. Good work today.' },
    ],
    recap: [
      'The past stem is the HE form: كَتَبَ. She adds ـَتْ; I, you and we add ـْتُ, ـْتَ / ـْتِ and ـْنَا.',
      'Without vowel marks, I / you / she all show as تـ. Listen, and use the context.',
      'The verb comes first and matches the person’s gender: ذَهَبَ أَحْمَد, ذَهَبَتْ لَيْلَى.',
      'Time words come at the end: أَمْس yesterday, الْأُسْبُوع الْمَاضِي last week.',
    ],
    words: [
      { term: 'ذَهَبَ (dhahaba)', means: 'he went', say: 'DHA-ha-ba' },
      { term: 'أَكَلَ (akala)', means: 'he ate', say: 'A-ka-la' },
      { term: 'شَرِبَ (shariba)', means: 'he drank', say: 'SHA-ri-ba' },
      { term: 'قَرَأَ (qaraʾa)', means: 'he read', say: 'QA-ra-ʾa' },
      { term: 'سَافَرَ (sāfara)', means: 'he traveled', say: 'SAA-fa-ra' },
      { term: 'وَصَلَ (waṣala)', means: 'he arrived', say: 'WA-sa-la' },
      { term: 'فَتَحَ (fataḥa)', means: 'he opened', say: 'FA-ta-ha' },
      { term: 'جَلَسَ (jalasa)', means: 'he sat', say: 'JA-la-sa' },
      { term: 'أَمْس (ams)', means: 'yesterday', say: 'AMS' },
      { term: 'الْأُسْبُوع الْمَاضِي (al-usbūʿ al-māḍī)', means: 'last week', say: 'al-us-BOOʿ al-MAA-dee' },
      { term: 'رِسَالَة (risāla)', means: 'letter, message', say: 'ri-SAA-la' },
    ],
    homework: {
      deed: 'Write ten sentences about yesterday, in the Arabic past',
      how: 'Write what you did yesterday in ten short sentences: ذَهَبْتُ, أَكَلْتُ, شَرِبْتُ, قَرَأْتُ… Use at least one “we” and one “he” or “she.” Read them aloud twice, then check the endings against the lesson’s board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab201-3',
    title: 'Was and did not: كان, and لم with the present verb',
    minutes: 13,
    goals: [
      'Say “was” and “were” with كَانَ for I, you, he, she and we',
      'Describe how things were, with the -an ending on the describing word',
      'Say “did not” with لَمْ and the present verb, and “was not” with لَمْ يَكُنْ',
    ],
    steps: [
      {
        say: 'Two small tools make a story come alive: كَانَ, “was,” and لَمْ, “did not.” With them you can say how things were and what you did not do.',
        board: {
          title: 'ARAB 201 · Was and did not',
          lines: [
            'كُنْتُ   kuntu — I was',
            'كَانَ   kāna — he was',
            'كَانَتْ   kānat — she was',
            'لَمْ + present verb   lam — did not',
          ],
        },
      },
      { say: 'In the present, Arabic has no “is,” as you learned in ARAB 102. In the past it does need a word: كَانَ. It is the one verb for every “was” and “were.”' },
      {
        say: 'كَانَ changes like other past verbs, but its middle shortens: كُنْتُ, not “kānatu.” Learn it as a set.',
        board: {
          title: 'كَانَ — was, were',
          lines: [
            'كُنْتُ   kuntu — I was',
            'كُنْتَ / كُنْتِ   kunta / kunti — you were (m / f)',
            'كَانَ   kāna — he was',
            'كَانَتْ   kānat — she was',
            'كُنَّا   kunnā — we were',
          ],
        },
      },
      { phrase: { text: 'كُنْتُ فِي الْبَيْت', say: 'kuntu fī l-bayt · KUN-tu fee l-BAYT', means: 'I was at home' } },
      { phrase: { text: 'أَيْنَ كُنْتَ أَمْس؟', say: 'ayna kunta ams · AY-na KUN-ta AMS', means: 'Where were you yesterday? (to a man)' } },
      {
        say: 'To say how things were, put the describing word after كَانَ with an -an ending, written ـًا. You know it from غَدًا and شُكْرًا.',
        board: {
          title: 'كَانَ + a describing word',
          lines: [
            'كَانَ الْجَوّ جَمِيلًا   The weather was beautiful',
            'كُنْتُ جَائِعًا   I was hungry',
            'كُنْتُ مُتْعَبًا   I was tired',
            'كَانَ الْمَطْعَم مُغْلَقًا   The restaurant was closed',
          ],
        },
      },
      { say: 'A woman who was hungry says كُنْتُ جَائِعَةً, with ـَةً. The describing word matches the person. And the weather, الْجَوّ, is masculine.' },
      { say: 'One honest note. Formal Arabic has short endings on most nouns too. Speakers drop them at the end of a phrase, and so do we. Keep the -an after كَانَ.' },
      { speak: { text: 'كُنْتُ جَائِعًا', say: 'kuntu jāʾiʿan · KUN-tu JAA-ʾi-ʿan', means: 'I was hungry' } },
      { speak: { text: 'كَانَ الْجَوّ جَمِيلًا', say: 'kāna l-jaww jamīlan · KAA-na l-JAWW ja-MEE-lan', means: 'The weather was beautiful' } },
      {
        say: 'Now “did not.” Use لَمْ and put the verb in the PRESENT, with a sukun at its end. Odd, but easy: لَمْ أَكْتُبْ means “I did not write.”',
        board: {
          title: 'لَمْ + the present verb',
          lines: [
            'لَمْ أَكْتُبْ   lam aktub — I did not write',
            'لَمْ يَذْهَبْ   lam yadhhab — he did not go',
            'لَمْ نَأْكُلْ   lam naʾkul — we did not eat',
            'لَمْ أَشْرَبْ   lam ashrab — I did not drink',
          ],
        },
      },
      { say: 'You already know the present from ARAB 103. Nothing new to memorize: put لَمْ in front of the present verb, and the meaning turns to the past.' },
      { say: 'Watch لَمْ تَذْهَبْ. It means “you (m) did not go” or “she did not go,” because تـ begins both. Context settles it, as it did with the past.' },
      { phrase: { text: 'لَمْ أَذْهَبْ إِلَى الْمَدْرَسَة', say: 'lam adhhab ilā l-madrasa · lam ADH-hab i-LAA l-MAD-ra-sa', means: 'I did not go to school' } },
      { phrase: { text: 'لَمْ نَشْرَبْ قَهْوَة', say: 'lam nashrab qahwa · lam NASH-rab QAH-wa', means: 'We did not drink coffee' } },
      {
        say: 'To say “was not,” use لَمْ with the present of كَانَ. That is يَكُون, shortened to يَكُنْ. It is a set, so learn it whole.',
        board: {
          title: 'لَمْ يَكُنْ — was not',
          lines: [
            'لَمْ أَكُنْ   lam akun — I was not',
            'لَمْ يَكُنْ   lam yakun — he / it was not',
            'لَمْ تَكُنْ   lam takun — she was not',
            'لَمْ نَكُنْ   lam nakun — we were not',
          ],
        },
      },
      { say: 'Put it together: لَمْ أَكُنْ جَائِعًا means “I was not hungry.” The describing word keeps its -an, just as after كَانَ.' },
      { speak: { text: 'لَمْ أَكُنْ فِي الْبَيْت', say: 'lam akun fī l-bayt · lam a-KUN fee l-BAYT', means: 'I was not at home' } },
      {
        check: {
          ask: 'Which sentence means “I was not at home”?',
          replies: ['كُنْتُ فِي الْبَيْت', 'لَمْ أَكُنْ فِي الْبَيْت', 'لَمْ أَذْهَبْ إِلَى الْبَيْت'],
          right: 1,
          why: 'لَمْ أَكُنْ is “I was not.” كُنْتُ is “I was,” and the third says “I did not go to the house.”',
        },
      },
      {
        check: {
          ask: 'Your friend says: لَمْ يَشْرَبْ قَهْوَة. What happened?',
          replies: ['He drank coffee', 'He will drink coffee', 'He did not drink coffee'],
          right: 2,
          why: 'لَمْ plus a present-looking verb always speaks about the past: he did not drink coffee.',
        },
      },
      {
        check: {
          ask: 'The restaurant is masculine. Which sentence says “the restaurant was closed”?',
          replies: ['كَانَ الْمَطْعَم مُغْلَقًا', 'كُنْتُ الْمَطْعَم مُغْلَقًا', 'كَانَتْ الْمَطْعَم مُغْلَقًا'],
          right: 0,
          why: 'مَطْعَم is masculine, so it takes كَانَ, “he / it was.” كُنْتُ is “I was,” and كَانَتْ is for a feminine thing.',
        },
      },
      {
        lab: {
          title: 'Coffee with Umm Khalil',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil is pouring. She wants to know where you were and what you did. Answer her in the past.',
          steps: [
            { do: 'Take the cup she offers', see: 'She pours a thimble of cardamom coffee, then asks: أَيْنَ كُنْتَ أَمْس؟ “Where were you yesterday?”' },
            {
              do: 'Tell her where you were',
              ask: 'You were at the library. What do you say?',
              replies: ['كَانَ فِي الْمَكْتَبَة', 'كُنْتُ فِي الْمَكْتَبَة', 'كُنَّا فِي الْمَكْتَبَة'],
              right: 1,
              why: 'Kuntu is “I was.” كَانَ would be “he was,” and كُنَّا “we were.”',
            },
            { do: 'Hear her next question', see: 'She asks: هَلْ شَرِبْتَ قَهْوَة أَمْس؟ “Did you drink coffee yesterday?” You did not.' },
            {
              do: 'Say you did not',
              ask: 'Which reply says “I did not drink coffee”?',
              replies: ['لَمْ يَشْرَبْ قَهْوَة', 'لَمْ نَشْرَبْ قَهْوَة', 'لَمْ أَشْرَبْ قَهْوَة'],
              right: 2,
              why: 'The أ in أَشْرَبْ is “I.” يَشْرَبْ is “he,” and نَشْرَبْ is “we.”',
            },
            { do: 'Tilt the cup', see: 'You tilt the cup from side to side, and she stops pouring. In a majlis that says “enough, thank you” without a word. She smiles.' },
          ],
          record: 'Write three sentences: where you were yesterday, how you felt, and one thing you did not do.',
          after: 'Where you were, how it was, what you did not do. That is the stuff of every story.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I was not at home.”', accept: [...arabic('لم أكن في البيت', 'لم أكن في المنزل', 'لم أكن في بيتي'), ...roman('lam akun fī al-bayt', 'lam akun fī l-bayt', 'lam akun fī al-manzil', 'lam akun fī l-manzil', 'lam akun fī baytī')], hint: 'lam + akun + in the house' } },
      { translate: { ask: 'Write in Arabic or romanization: “We did not eat.”', accept: [...arabic('لم نأكل'), ...roman('lam na{ʾ|}kul')], hint: 'lam + the we form of the present' } },
      {
        listen: {
          text: 'لَمْ يَذْهَبْ أَحْمَد إِلَى الْمَدْرَسَة',
          ask: 'What do you hear about Ahmad?',
          replies: ['He went to school', 'He did not go to school', 'He will not go to school'],
          right: 1,
          why: 'لَمْ plus يَذْهَبْ is “he did not go.” Ahmad stayed away from school.',
        },
      },
      {
        listen: {
          text: 'كُنَّا فِي الْقَاهِرَة',
          ask: 'Who was in Cairo?',
          replies: ['I was', 'We were', 'She was'],
          right: 1,
          why: 'كُنَّا, with the doubled ن, is “we were.” كُنْتُ is “I was,” and كَانَتْ is “she was.”',
        },
      },
      {
        note: {
          prompt: 'Describe yesterday in four lines: where you were (كُنْتُ…), how you felt (كُنْتُ جَائِعًا…), and two things you did not do (لَمْ أَ…).',
          example: 'كُنْتُ فِي الْبَيْت. كُنْتُ مُتْعَبًا. لَمْ أَذْهَبْ إِلَى الْمَكْتَبَة.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you can say how things were and what did not happen. Next time we put the pieces in order. Good work today.' },
    ],
    recap: [
      'كَانَ is “was”: كُنْتُ I, كُنْتَ / كُنْتِ you, كَانَ he, كَانَتْ she, كُنَّا we.',
      'The describing word after كَانَ takes -an: كَانَ الْجَوّ جَمِيلًا.',
      'لَمْ plus the present verb, ending in a sukun, means “did not”: لَمْ أَكْتُبْ.',
      '“Was not” is لَمْ يَكُنْ, with أَكُنْ, تَكُنْ and نَكُنْ for the other people.',
    ],
    words: [
      { term: 'كَانَ (kāna)', means: 'he / it was', say: 'KAA-na' },
      { term: 'كُنْتُ (kuntu)', means: 'I was', say: 'KUN-tu' },
      { term: 'كَانَتْ (kānat)', means: 'she / it was', say: 'KAA-nat' },
      { term: 'كُنَّا (kunnā)', means: 'we were', say: 'KUN-naa' },
      { term: 'لَمْ (lam)', means: 'did not (with the present verb)', say: 'LAM' },
      { term: 'لَمْ يَكُنْ (lam yakun)', means: 'was not', say: 'lam ya-KUN' },
      { term: 'جَائِع (jāʾiʿ)', means: 'hungry', say: 'JAA-ʾiʿ' },
      { term: 'مُتْعَب (mutʿab)', means: 'tired', say: 'mut-ʿAB' },
      { term: 'سَعِيد (saʿīd)', means: 'happy', say: 'sa-ʿEED' },
      { term: 'حَارّ (ḥārr)', means: 'hot', say: 'HAARR' },
      { term: 'بَارِد (bārid)', means: 'cold', say: 'BAA-rid' },
      { term: 'الْجَوّ (al-jaww)', means: 'the weather', say: 'al-JAWW' },
    ],
    homework: {
      deed: 'Write a journal page in Arabic: where you were, how it was',
      how: 'Pick three times from yesterday (morning, afternoon, evening). For each, write where you were (كُنْتُ فِي…) and how you felt or how the weather was (كُنْتُ… / كَانَ الْجَوّ…). Add three things you did not do with لَمْ. Read it aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab201-4',
    title: 'Telling it in order: ثم, بعد ذلك, عندما, لأنّ',
    minutes: 13,
    goals: [
      'Put a story in order with أَوَّلًا, ثُمَّ, بَعْد ذَلِك and أَخِيرًا',
      'Say “when” about a past moment with عِنْدَمَا',
      'Give a reason with لِأَنَّ followed by a noun or an ending',
    ],
    steps: [
      {
        say: 'A story is things in order. A few small words carry the order, and you can learn them in one sitting. First, the four that lead the way.',
        board: {
          title: 'ARAB 201 · Order words',
          lines: [
            'أَوَّلًا   awwalan — first',
            'ثُمَّ   thumma — then',
            'بَعْد ذَلِك   baʿd dhālik — after that',
            'أَخِيرًا   akhīran — finally',
          ],
        },
      },
      { say: 'Here is a tiny story of a morning. Listen to each line, and watch the order words at the front.' },
      { phrase: { text: 'أَوَّلًا، اِسْتَيْقَظْتُ', say: 'awwalan, istayqaẓtu · aw-WA-lan, is-tay-QAZ-tu', means: 'First, I woke up' } },
      { phrase: { text: 'ثُمَّ شَرِبْتُ الْقَهْوَة', say: 'thumma sharibtu l-qahwa · THUM-ma sha-RIB-tu l-QAH-wa', means: 'Then I drank the coffee' } },
      { phrase: { text: 'بَعْد ذَلِك ذَهَبْتُ إِلَى الْمَدْرَسَة', say: 'baʿd dhālik dhahabtu ilā l-madrasa · BAʿD DHAA-lik DHA-hab-tu i-LAA l-MAD-ra-sa', means: 'After that I went to school' } },
      { phrase: { text: 'أَخِيرًا رَجَعْتُ إِلَى الْبَيْت', say: 'akhīran rajaʿtu ilā l-bayt · a-KHEE-ran ra-JAʿ-tu i-LAA l-BAYT', means: 'Finally I returned home' } },
      { say: 'ثُمَّ means “then,” with a small step in time. The little وَ only means “and.” Use وَ for things together, and ثُمَّ for the next step.' },
      {
        say: 'عِنْدَمَا is “when,” for a moment in the past. It is عِنْد, at, plus مَا: “at the time that.” A past verb follows it, then a comma.',
        board: {
          title: 'عِنْدَمَا — when',
          lines: [
            'عِنْدَمَا + past verb, …   when …, …',
            'عِنْدَمَا وَصَلْتُ، كَانَ الْمَطْعَم مُغْلَقًا',
            'When I arrived, the restaurant was closed.',
          ],
        },
      },
      { say: 'The عِنْدَمَا part sets the moment. The second part says what was true, or what happened next. It is the same shape as in English.' },
      {
        say: 'لِأَنَّ is “because.” Right after it comes a noun or a small ending for a person: he, she, I or we. You met such endings in أَخِي, “my brother.”',
        board: {
          title: 'لِأَنَّ — because',
          lines: [
            'لِأَنَّهُ   li-annahu — because he / it',
            'لِأَنَّهَا   li-annahā — because she / it',
            'لِأَنِّي   li-annī — because I',
            'لِأَنَّنَا   li-annanā — because we',
            'لِأَنَّ + a noun   li-anna — because the …',
          ],
        },
      },
      { say: 'The usual mistake is a bare verb straight after لِأَنَّ. Never do that. Give it a noun or an ending first, then the verb or the describing word.' },
      { speak: { text: 'لِأَنِّي كُنْتُ مُتْعَبًا', say: 'li-annī kuntu mutʿaban · li-AN-nee KUN-tu mut-ʿA-ban', means: 'Because I was tired' } },
      { say: 'With a noun, it reads: لِأَنَّ الْمَطْعَم كَانَ مُغْلَقًا, because the restaurant was closed. The noun’s short ending is dropped, as before.' },
      {
        say: 'Now watch the whole toolbox work together: roots, the past, كَانَ, لَمْ and the order words. This is how you tell a story.',
        board: {
          title: 'A short story, in order',
          lines: [
            'عِنْدَمَا وَصَلْنَا، كَانَ الْمَطْعَم مُغْلَقًا.',
            'ثُمَّ ذَهَبْنَا إِلَى الْمَخْبَز لِأَنَّهُ كَانَ قَرِيبًا.',
            'أَخِيرًا أَكَلْنَا الْخُبْز.',
          ],
        },
      },
      { say: 'Read it as a story: when we arrived the restaurant was closed. Then we went to the bakery, because it was near. Finally we ate bread.' },
      { say: 'Order words can be stacked: أَوَّلًا … ثُمَّ … ثُمَّ … أَخِيرًا. Use as many ثُمَّ as the story needs. Do not use more than one أَخِيرًا.' },
      { speak: { text: 'ثُمَّ شَرِبْتُ الْقَهْوَة', say: 'thumma sharibtu l-qahwa · THUM-ma sha-RIB-tu l-QAH-wa', means: 'Then I drank the coffee' } },
      { speak: { text: 'عِنْدَمَا وَصَلْتُ، كَانَ الْمَطْعَم مُغْلَقًا', say: 'ʿindamā waṣaltu, kāna l-maṭʿam mughlaqan · ʿin-DA-maa wa-SAL-tu', means: 'When I arrived, the restaurant was closed' } },
      {
        check: {
          ask: 'You want to say “because I was hungry.” Which is right?',
          replies: ['لِأَنِّي كُنْتُ جَائِعًا', 'لِأَنَّ كُنْتُ جَائِعًا', 'عِنْدَمَا كُنْتُ جَائِعًا'],
          right: 0,
          why: 'After لِأَنَّ you need an ending, so لِأَنِّي (“because I”). A bare verb after it is the common mistake, and عِنْدَمَا means “when.”',
        },
      },
      {
        check: {
          ask: 'A story says: ثُمَّ ذَهَبْتُ… أَخِيرًا رَجَعْتُ… Which happened LAST?',
          replies: ['I went', 'I returned', 'Both at once'],
          right: 1,
          why: 'أَخِيرًا means “finally,” so رَجَعْتُ, “I returned,” is the end. ثُمَّ marks an earlier step.',
        },
      },
      {
        check: {
          ask: 'Which word do you need for “When I arrived, it was closed”?',
          replies: ['لِأَنَّ', 'عِنْدَمَا', 'أَخِيرًا'],
          right: 1,
          why: 'عِنْدَمَا is “when.” لِأَنَّ gives a reason, and أَخِيرًا says “finally.”',
        },
      },
      {
        lab: {
          title: 'The cut-up story',
          at: 2,
          intro: 'Come to the newsstand. Samir has a short story cut into strips for you to put in order. Read each strip. The order words will help.',
          steps: [
            { do: 'Spread out the strips', see: 'Three strips lie on the counter: ثُمَّ ذَهَبَ إِلَى الْمَدْرَسَة, then أَوَّلًا شَرِبَ أَحْمَد الْقَهْوَة, then أَخِيرًا رَجَعَ إِلَى الْبَيْت.' },
            {
              do: 'Find the first strip',
              ask: 'Which strip opens the story?',
              replies: ['ثُمَّ ذَهَبَ إِلَى الْمَدْرَسَة', 'أَخِيرًا رَجَعَ إِلَى الْبَيْت', 'أَوَّلًا شَرِبَ أَحْمَد الْقَهْوَة'],
              right: 2,
              why: 'أَوَّلًا means “first,” so Ahmad drinking his coffee begins the story. ثُمَّ is a later step, and أَخِيرًا ends it.',
            },
            {
              do: 'Find the last strip',
              ask: 'Which strip closes the story?',
              replies: ['أَخِيرًا رَجَعَ إِلَى الْبَيْت', 'ثُمَّ ذَهَبَ إِلَى الْمَدْرَسَة', 'أَوَّلًا شَرِبَ أَحْمَد الْقَهْوَة'],
              right: 0,
              why: 'أَخِيرًا is “finally.” The story ends with Ahmad returning home.',
            },
            { do: 'Add a strip about the weather', see: 'Samir writes one more: عِنْدَمَا خَرَجَ، كَانَ الْجَوّ حَارًّا. “When he went out, the weather was hot.” It sets the moment, so it sits near the start.' },
            {
              do: 'Read the last strip aloud',
              ask: 'What does عِنْدَمَا tell you about the weather strip?',
              replies: ['It says why he went out', 'It gives the moment when it was hot', 'It says he will go out'],
              right: 1,
              why: 'عِنْدَمَا is “when,” so the strip gives the moment. A reason would use لِأَنَّ, and a plan would need the future.',
            },
          ],
          record: 'Write your own story strips: one with أَوَّلًا, one with ثُمَّ, one with أَخِيرًا.',
          after: 'Now a story has a front, a middle and an end. Samir will keep a copy for you.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Then I went home.”', accept: [...arabic('ثم ذهبت إلى البيت', 'ثم ذهبت إلى المنزل', 'ثم ذهبت إلى بيتي'), ...roman('thumma dhahabtu ilā al-bayt', 'thumma dhahabtu ilā l-bayt', 'thumma dhahabtu ilā al-manzil', 'thumma dhahabtu ilā l-manzil', 'thumma dhahabtu ilā baytī')], hint: 'thumma + dhahabtu + to the house' } },
      { translate: { ask: 'Write in Arabic or romanization: “because I was tired”', accept: [...arabic('لأني كنت متعبا', 'لأنني كنت متعبا'), ...roman('li-annī kuntu mut{ʿ}aban', 'li-annanī kuntu mut{ʿ}aban')], hint: 'li-anni + kuntu + tired, with -an' } },
      {
        listen: {
          text: 'عِنْدَمَا وَصَلْتُ، كَانَ الْجَوّ حَارًّا',
          ask: 'What was the weather like when the speaker arrived?',
          replies: ['Cold', 'Hot', 'Beautiful'],
          right: 1,
          why: 'حَارًّا (ḥārran) means hot. عِنْدَمَا وَصَلْتُ says the moment: when I arrived.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when do you use عِنْدَمَا, and when do you use لِأَنَّ?',
          look: ['when', 'because', 'moment', 'reason'],
          model: 'عِنْدَمَا means “when” and sets a moment in time, followed by a past verb. لِأَنَّ means “because,” gives a reason, and is followed by a noun or an ending such as لِأَنِّي.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now tell a story: a root, a past verb, how it was, what did not happen, and the order. Next class: plans and opinions. شُكْرًا!' },
    ],
    recap: [
      'Order words: أَوَّلًا first, ثُمَّ then, بَعْد ذَلِك after that, أَخِيرًا finally.',
      'عِنْدَمَا means “when” and takes a past verb: عِنْدَمَا وَصَلْتُ، كَانَ الْمَطْعَم مُغْلَقًا.',
      'لِأَنَّ means “because.” A noun or an ending comes next: لِأَنِّي, لِأَنَّهُ, لِأَنَّ الْمَطْعَم.',
      'A story chains a past verb, كَانَ for how things were, and these small words.',
    ],
    words: [
      { term: 'أَوَّلًا (awwalan)', means: 'first', say: 'aw-WA-lan' },
      { term: 'ثُمَّ (thumma)', means: 'then', say: 'THUM-ma' },
      { term: 'بَعْد ذَلِك (baʿd dhālik)', means: 'after that', say: 'BAʿD DHAA-lik' },
      { term: 'أَخِيرًا (akhīran)', means: 'finally', say: 'a-KHEE-ran' },
      { term: 'عِنْدَمَا (ʿindamā)', means: 'when (a past moment)', say: 'ʿin-DA-maa' },
      { term: 'لِأَنَّ (li-anna)', means: 'because', say: 'li-AN-na' },
      { term: 'لِأَنِّي (li-annī)', means: 'because I', say: 'li-AN-nee' },
      { term: 'لِأَنَّهُ (li-annahu)', means: 'because he, because it', say: 'li-AN-na-hu' },
      { term: 'اِسْتَيْقَظَ (istayqaẓa)', means: 'he woke up', say: 'is-TAY-qa-za' },
      { term: 'رَجَعَ (rajaʿa)', means: 'he returned', say: 'RA-ja-ʿa' },
      { term: 'قَرِيب (qarīb)', means: 'near', say: 'qa-REEB' },
      { term: 'قِصَّة (qiṣṣa)', means: 'story', say: 'QIS-sa' },
    ],
    homework: {
      deed: 'Tell the story of your day in Arabic, written and recorded',
      how: 'Write six or seven sentences about your day. Use أَوَّلًا, ثُمَّ, بَعْد ذَلِك and أَخِيرًا; one عِنْدَمَا; one لِأَنَّ with an ending such as لِأَنِّي. Then record yourself reading it on your phone and listen back once.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is the root of مَكْتَبَة, “library”?',
    replies: ['م ك ت', 'ك ت ب', 'ت ب ة', 'م ك ب'],
    right: 1,
    why: 'Drop the مَـ in front and the ة at the end. The solid letters ك ت ب remain, the root of writing.',
  },
  {
    ask: 'مَخْبَز is “bakery” and خُبْز is “bread.” What does the مَـ pattern tell you a مَخْبَز is?',
    replies: ['The doer who makes bread', 'The thing that is made', 'The place of bread', 'The act of eating'],
    right: 2,
    why: 'The مَـ pattern names a place: مَخْبَز is the place of bread, a bakery. The doer pattern is like كَاتِب.',
  },
  {
    ask: 'Which is the word for “writer,” the one who does the writing?',
    replies: ['مَكْتَب', 'مَكْتُوب', 'كِتَاب', 'كَاتِب'],
    right: 3,
    why: 'كَاتِب (kātib) is the doer pattern. مَكْتَب is a place, مَكْتُوب is “written,” and كِتَاب is a book.',
  },
  {
    ask: 'Which sentence means “we drank the coffee”?',
    replies: ['شَرِبْتُ الْقَهْوَة', 'شَرِبْنَا الْقَهْوَة', 'شَرِبَ الْقَهْوَة', 'شَرِبْتَ الْقَهْوَة'],
    right: 1,
    why: 'The ending ـْنَا is “we.” ـْتُ is “I,” the bare stem شَرِبَ is “he,” and ـْتَ is “you (m).”',
  },
  {
    ask: 'Layla went to the library. Which sentence says it?',
    replies: ['ذَهَبَ لَيْلَى إِلَى الْمَكْتَبَة', 'ذَهَبْتُ لَيْلَى إِلَى الْمَكْتَبَة', 'ذَهَبَتْ لَيْلَى إِلَى الْمَكْتَبَة', 'ذَهَبْنَا لَيْلَى إِلَى الْمَكْتَبَة'],
    right: 2,
    why: 'The verb comes first and matches her gender, so it takes the she ending: ذَهَبَتْ لَيْلَى. The others are he, I and we.',
  },
  {
    ask: 'Which sentence means “I was hungry” (said by a man)?',
    replies: ['كَانَ جَائِعًا', 'كَانَتْ جَائِعَةً', 'كُنَّا جَائِعِينَ', 'كُنْتُ جَائِعًا'],
    right: 3,
    why: 'كُنْتُ is “I was,” and the describing word takes -an: جَائِعًا. كَانَ is “he was,” كَانَتْ “she was,” and كُنَّا “we were.”',
  },
  {
    ask: 'Which sentence means “I did not go to school”?',
    replies: ['لَمْ أَذْهَبْ إِلَى الْمَدْرَسَة', 'لَمْ ذَهَبْتُ إِلَى الْمَدْرَسَة', 'لَنْ أَذْهَبَ إِلَى الْمَدْرَسَة', 'لَا ذَهَبْتُ إِلَى الْمَدْرَسَة'],
    right: 0,
    why: 'لَمْ takes the PRESENT verb, so لَمْ أَذْهَبْ is “I did not go.” لَمْ with a past verb is wrong, and لَنْ would be “will not.”',
  },
  {
    ask: 'Which sentence means “he was not at home”?',
    replies: ['كَانَ فِي الْبَيْت', 'لَمْ أَكُنْ فِي الْبَيْت', 'لَمْ يَذْهَبْ إِلَى الْبَيْت', 'لَمْ يَكُنْ فِي الْبَيْت'],
    right: 3,
    why: 'لَمْ يَكُنْ is “he was not.” لَمْ أَكُنْ is “I was not,” and the third says “he did not go to the house.”',
  },
  {
    ask: 'In a story, which word sets the MOMENT: “When I arrived, the restaurant was closed”?',
    replies: ['لِأَنَّ', 'أَخِيرًا', 'عِنْدَمَا', 'ثُمَّ'],
    right: 2,
    why: 'عِنْدَمَا means “when” and takes a past verb. لِأَنَّ gives a reason, أَخِيرًا is “finally,” and ثُمَّ is “then.”',
  },
  {
    ask: 'You want to say “I stayed home because I was tired.” Which ending fits after لِأَنَّ for “I”?',
    replies: ['لِأَنِّي كُنْتُ مُتْعَبًا', 'لِأَنَّ كُنْتُ مُتْعَبًا', 'لِأَنَّهُ كُنْتُ مُتْعَبًا', 'لِأَنَّ لَمْ أَكُنْ مُتْعَبًا'],
    right: 0,
    why: 'After لِأَنَّ you need an ending: لِأَنِّي is “because I.” A bare verb is wrong, لِأَنَّهُ means “because he,” and the last says “not tired.”',
  },
];
