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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab201-5',
    title: 'Root detective: meet a new word, find its family',
    minutes: 13,
    goals: [
      'Strip a new word to its root and name its pattern (doer, place, tool, done)',
      'Guess a new word’s meaning, then check the guess in a dictionary',
      'Spot the traps: root letters that look like extras, and words that drift',
    ],
    steps: [
      {
        say: 'Welcome to unit 2: practice. You learned to see a root; today you use it like a detective on words you have never met. Four steps every time.',
        board: {
          title: 'ARAB 201 · Root detective',
          lines: [
            'Step 1   strip the extras (مَـ, ة, long vowels)',
            'Step 2   name the pattern: doer, place, tool, done',
            'Step 3   guess the meaning',
            'Step 4   check it in a dictionary',
          ],
        },
      },
      {
        say: 'A new root: ع م ل, the idea of working. عَمِلَ is “he worked.” See how one root fills four jobs.',
        board: {
          title: 'The root ع م ل — working',
          lines: [
            'عَمِلَ   ʿamila — he worked',
            'عَمَل   ʿamal — work, a job',
            'عَامِل   ʿāmil — a worker (the doer)',
            'مَعْمَل   maʿmal — a lab (the place of work)',
          ],
        },
      },
      { phrase: { text: 'عَمِلْتُ أَمْس', say: 'ʿamiltu ams · ʿa-MIL-tu AMS', means: 'I worked yesterday' } },
      { phrase: { text: 'أَيْنَ الْمَعْمَل؟', say: 'ayna l-maʿmal · AY-na l-MAʿ-mal', means: 'Where is the lab?' } },
      {
        say: 'Now four patterns, not one. The doer sounds like كَاتِب. A place starts with مَـ, a tool with مِـ. And “done” sounds like مَكْتُوب.',
        board: {
          title: 'Four patterns to know',
          lines: [
            'the doer   كَاتِب, عَامِل',
            'the place   مَكْتَب, مَعْمَل, مَخْرَج',
            'the tool   مِفْتَاح — a key',
            'the thing done   مَكْتُوب, مَفْتُوح',
          ],
        },
      },
      {
        say: 'Another root: ف ت ح, opening. فَتَحَ is “he opened.” A tool for opening is a key: مِفْتَاح. And what has been opened is مَفْتُوح, “open.”',
        board: {
          title: 'The root ف ت ح — opening',
          lines: [
            'فَتَحَ   fataḥa — he opened',
            'مِفْتَاح   miftāḥ — a key (a tool for opening)',
            'مَفْتُوح   maftūḥ — open (opened)',
            'مُغْلَق   mughlaq — closed (the opposite)',
          ],
        },
      },
      { phrase: { text: 'الْبَاب مَفْتُوح', say: 'al-bāb maftūḥ · al-BAAB maf-TOOH', means: 'The door is open' } },
      { phrase: { text: 'أَيْنَ الْمِفْتَاح؟', say: 'ayna l-miftāḥ · AY-na l-mif-TAAH', means: 'Where is the key?' } },
      { say: 'A worked case. You saw مَخْرَج on exit signs in ARAB 104. Strip the مَـ and you get خ ر ج, going out.' },
      { say: 'So مَخْرَج is the place of going out: an exit. The sign was a root word all along.' },
      { say: 'Your turn. A new root: س ك ن, the idea of living somewhere. Strip the مَـ from مَسْكَن, name the pattern, and guess. The steps never change.' },
      {
        check: {
          ask: 'The root س ك ن means “to live, to dwell.” What is a مَسْكَن most likely to be?',
          replies: ['A key for the house', 'A person who lives there', 'A dwelling, the place you live'],
          right: 2,
          why: 'The مَـ pattern names a place, so it is the place of dwelling. A person who lives there would be a doer, like سَاكِن.',
        },
      },
      { say: 'Trap one: some root letters look like extras. In مَكْتَبَة the ت is a root letter, not an ending.' },
      { say: 'The root’s letters are the ones that stay in every cousin. Test it: كَتَبَ, كِتَاب and كَاتِب all keep the ت.' },
      { say: 'Trap two. A pattern is a strong hint, not a promise. مَكْتَب is an office and also a desk. Words drift. So guess first, then check.' },
      {
        say: 'Checking takes a minute. Look the word up, find its root, and compare it with your guess.',
        board: {
          title: 'Check your guess',
          lines: [
            'Look the word up in a dictionary or Wiktionary',
            'Find the root and the pattern it lists',
            'Mark your guess ✓ or ✗',
            'Keep a list of the ✗ and read it each week',
          ],
        },
      },
      { say: 'Mark each guess right or wrong. Keep a list of the wrong ones. That list is your best teacher.' },
      { speak: { text: 'عَمِلْتُ فِي الْمَعْمَل', say: 'ʿamiltu fī l-maʿmal · ʿa-MIL-tu fee l-MAʿ-mal', means: 'I worked in the lab' } },
      { speak: { text: 'الْمَخْرَج هُنَاك', say: 'al-makhraj hunāk · al-MAKH-raj hu-NAAK', means: 'The exit is there' } },
      { speak: { text: 'هَلْ فَتَحْتَ الْبَاب؟', say: 'hal fataḥta l-bāb · hal fa-TAH-ta l-BAAB', means: 'Did you open the door? (to a man)' } },
      {
        check: {
          ask: 'You see عَامِل on a sign, and you know عَمِلَ means “he worked.” Which pattern is عَامِل?',
          replies: ['The doer: a worker', 'The place: a workplace', 'The tool: a work machine'],
          right: 0,
          why: 'The doer pattern sounds like كَاتِب, with a long ā after the first letter. So عَامِل is the one who works, a worker.',
        },
      },
      {
        lab: {
          title: 'The detective’s card table',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has laid out word cards face down. Pick one, and work it with the four steps.',
          steps: [
            { do: 'Turn over the first card', see: 'The card says مِفْتَاح. Strip the extras: ف ت ح. The مِـ at the front is the tool pattern, so a tool for opening.' },
            {
              do: 'Turn over the second card',
              ask: 'The card says مَعْمَل. The root is ع م ل, working. What is it?',
              replies: ['A worker', 'A lab, the place of work', 'A job'],
              right: 1,
              why: 'The مَـ pattern is the place pattern: the place of work, a lab. A worker would be عَامِل, and a job عَمَل.',
            },
            {
              do: 'Turn over the third card',
              ask: 'The card says مَفْتُوح. Which is the right guess?',
              replies: ['A key', 'The place of opening', 'Open, the thing that has been opened'],
              right: 2,
              why: 'The long ū after the middle letter is the “done” pattern, like مَكْتُوب, “written.” Opened gives open.',
            },
            { do: 'Check the guesses with Umm Khalil', see: 'She nods at all three and adds: “Keep the cards you got wrong. You will remember those best.” Then she pours you coffee.' },
          ],
          record: 'Write the three words, each with its root, pattern and meaning, and mark which guesses you got right.',
          after: 'That is how a reader grows fast: guess, check, keep the misses.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The door is open.”', accept: [...arabic('الباب مفتوح'), ...roman('al-bāb maftūḥ', 'al-baab maftooh')], hint: 'the door + the “done” pattern of ف ت ح' } },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the key?”', accept: [...arabic('أين المفتاح؟'), ...roman('ayna l-miftāḥ', 'ayna al-miftāḥ')], hint: 'ayna + the tool pattern of ف ت ح' } },
      {
        listen: {
          text: 'مَعْمَل',
          ask: 'You hear one word. It starts with مَـ and its root is ع م ل. What is it?',
          replies: ['A worker', 'A lab', 'He worked'],
          right: 1,
          why: 'Maʿmal starts with the place pattern: the place of work, a lab. A worker is ʿāmil and “he worked” is ʿamila.',
        },
      },
      {
        note: {
          prompt: 'Pick any root (ع م ل, ف ت ح, خ ر ج or س ك ن). Write its cousins, each with its pattern and meaning.',
          example: 'ف ت ح: فَتَحَ he opened, مِفْتَاح key (tool), مَفْتُوح open (done).',
        },
      },
      { pause: PAUSE },
      { say: 'Detective work gets faster with every card. Next you drill the past tense until the endings are automatic. شُكْرًا!' },
    ],
    recap: [
      'Four steps for any new word: strip the extras, name the pattern, guess the meaning, check it.',
      'Patterns: the doer (عَامِل), the place (مَعْمَل, مَخْرَج), the tool (مِفْتَاح), the thing done (مَفْتُوح).',
      'A root letter can look like an extra (the ت in مَكْتَبَة), and a pattern is a hint, not a promise.',
      'Keep a list of your wrong guesses. Reading it is the fastest way to improve.',
    ],
    words: [
      { term: 'عَمِلَ (ʿamila)', means: 'he worked', say: 'ʿA-mi-la' },
      { term: 'عَمَل (ʿamal)', means: 'work, a job', say: 'ʿA-mal' },
      { term: 'عَامِل (ʿāmil)', means: 'worker', say: 'ʿAA-mil' },
      { term: 'مَعْمَل (maʿmal)', means: 'laboratory', say: 'MAʿ-mal' },
      { term: 'سَكَنَ (sakana)', means: 'he lived, he dwelt', say: 'SA-ka-na' },
      { term: 'مَسْكَن (maskan)', means: 'a dwelling', say: 'MAS-kan' },
      { term: 'مِفْتَاح (miftāḥ)', means: 'key', say: 'mif-TAAH' },
      { term: 'مَفْتُوح (maftūḥ)', means: 'open', say: 'maf-TOOH' },
      { term: 'خَرَجَ (kharaja)', means: 'he went out', say: 'KHA-ra-ja' },
      { term: 'مَخْرَج (makhraj)', means: 'exit', say: 'MAKH-raj' },
    ],
    homework: {
      deed: 'Make a root-family chart from a real Arabic page, with your guesses',
      how: '1. Pick a short Arabic text: a news headline list, a menu, a sign, or a Wikipedia page in Arabic. 2. Copy eight words you do not know. 3. For each, write the root, the pattern (doer, place, tool or done) and your guess at the meaning. 4. Look each up and mark your guess ✓ or ✗. 5. Keep the chart and circle the ✗ words.',
      link: 'https://en.wiktionary.org/wiki/%D9%83%D8%AA%D8%A8',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab201-6',
    title: 'Past-tense drill: every ending, new verbs, no slips',
    minutes: 13,
    goals: [
      'Say and write the past for he, she, I, you (m and f) and we on new verbs',
      'Catch the common slips with a four-question check',
      'Choose between a verb-first and a person-first sentence',
    ],
    steps: [
      {
        say: 'Today is a drill, like scales on an instrument. It is the same past tense from unit 1, on new verbs, with every ending. Say each one out loud.',
        board: {
          title: 'The past, one more time',
          lines: [
            'he   the stem   دَخَلَ',
            'she   + ـَتْ   دَخَلَتْ',
            'I   + ـْتُ   دَخَلْتُ',
            'you   + ـْتَ (m)  ـْتِ (f)   دَخَلْتَ / دَخَلْتِ',
            'we   + ـْنَا   دَخَلْنَا',
          ],
        },
      },
      {
        say: 'Five new verbs, all sound: three solid letters, no surprises. دَخَلَ entered, سَمِعَ heard, فَهِمَ understood, سَأَلَ asked, لَعِبَ played.',
        board: {
          title: 'Five new verbs (he form)',
          lines: [
            'دَخَلَ   dakhala — he entered',
            'سَمِعَ   samiʿa — he heard',
            'فَهِمَ   fahima — he understood',
            'سَأَلَ   saʾala — he asked',
            'لَعِبَ   laʿiba — he played',
          ],
        },
      },
      {
        say: 'Drill them on a ladder. Say the he form, then add each ending in turn, out loud. Then climb the same ladder with the next verb.',
        board: {
          title: 'The drill ladder',
          lines: [
            'Say the he form   سَمِعَ',
            'Add she   سَمِعَتْ',
            'Add I   سَمِعْتُ',
            'Add you and we   سَمِعْتَ, سَمِعْنَا',
            'Then a new verb, same ladder',
          ],
        },
      },
      { phrase: { text: 'دَخَلْتُ الْمَكْتَب', say: 'dakhaltu l-maktab · da-KHAL-tu l-MAK-tab', means: 'I entered the office' } },
      { phrase: { text: 'فَهِمْتُ الدَّرْس', say: 'fahimtu d-dars · fa-HIM-tu d-DARS', means: 'I understood the lesson' } },
      { phrase: { text: 'لَعِبْنَا فِي الْمَدْرَسَة', say: 'laʿibnā fī l-madrasa · la-ʿIB-naa fee l-MAD-ra-sa', means: 'We played at school' } },
      { phrase: { text: 'هَلْ فَهِمْتِ؟', say: 'hal fahimti · hal fa-HIM-ti', means: 'Did you understand? (to a woman)' } },
      { say: 'Notice the I ending is the same for a man and a woman: ـْتُ. Only “you” splits by gender: ـْتَ to a man, ـْتِ to a woman.' },
      {
        say: 'Before you write any past verb, run four quick questions. Takes five seconds, and it catches most slips.',
        board: {
          title: 'Check every past verb',
          lines: [
            '1   Who did it? Choose the ending.',
            '2   A man or a woman? He or she.',
            '3   Is the verb first, before the doer?',
            '4   Say it aloud. Does the end sound right?',
          ],
        },
      },
      { say: 'A worked case. “Sara entered the office.” Who: Sara. A woman, so the she ending: دَخَلَتْ.' },
      { say: 'Verb first: دَخَلَتْ سَارَة الْمَكْتَب. Four questions, four yeses.' },
      { say: 'Slip one: starting with the person. أَحْمَد ذَهَبَ is possible in Arabic, but it stresses Ahmad. For plain news of what happened, lead with the verb.' },
      { say: 'Slip two: I and you look alike without vowel marks. Reading, use the context and the voice. Writing for a learner, put the marks on that last vowel.' },
      { say: 'Slip three: the doer comes after the verb and the verb still matches its gender: ذَهَبَ أَحْمَد, but ذَهَبَتْ لَيْلَى. Never mix them.' },
      {
        say: 'Time words go at the end, and two verbs link with وَ. Each verb keeps its own ending, so check each one on its own.',
        board: {
          title: 'Say it with the time',
          lines: [
            'دَخَلْتُ الْمَكْتَب أَمْس   I entered the office yesterday',
            'سَمِعْنَا الْقِصَّة الْأُسْبُوع الْمَاضِي',
            'دَخَلْتُ وَجَلَسْتُ   I entered and I sat',
          ],
        },
      },
      {
        check: {
          ask: 'Fill the gap: “___ سَارَة الْمَكْتَب” (Sara entered the office).',
          replies: ['دَخَلَ', 'دَخَلْتُ', 'دَخَلَتْ'],
          right: 2,
          why: 'Sara is a woman, so the verb takes the she ending ـَتْ. دَخَلَ is for a man, and دَخَلْتُ means “I entered.”',
        },
      },
      { speak: { text: 'سَمِعْتُ الْقِصَّة', say: 'samiʿtu l-qiṣṣa · sa-MIʿ-tu l-QIS-sa', means: 'I heard the story' } },
      { speak: { text: 'سَأَلْتُ الْمُعَلِّم', say: 'saʾaltu l-muʿallim · sa-ʾAL-tu l-mu-ʿAL-lim', means: 'I asked the teacher' } },
      { speak: { text: 'دَخَلْنَا الْبَيْت', say: 'dakhalnā l-bayt · da-KHAL-naa l-BAYT', means: 'We entered the house' } },
      {
        check: {
          ask: 'Which sentence means “Did you (a woman) understand the lesson?”',
          replies: ['هَلْ فَهِمْتَ الدَّرْس؟', 'هَلْ فَهِمْتِ الدَّرْس؟', 'هَلْ فَهِمَتْ الدَّرْس؟'],
          right: 1,
          why: 'To a woman, “you” ends in ـْتِ. ـْتَ is for a man, and فَهِمَتْ would mean “she understood.”',
        },
      },
      {
        check: {
          ask: 'A woman says “I played at school yesterday.” Which verb does she use?',
          replies: ['لَعِبْتُ', 'لَعِبَتْ', 'لَعِبْنَا'],
          right: 0,
          why: 'The I ending ـْتُ is the same for men and women. لَعِبَتْ would mean “she played,” and لَعِبْنَا “we played.”',
        },
      },
      {
        lab: {
          title: 'Mend the cards',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has a stack of cards, each with one slip in it. Read them, find the slip, and mend it.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'The card says ذَهَبَتْ أَحْمَد إِلَى الْمَدْرَسَة. What is wrong?',
              replies: ['The verb has the she ending, but Ahmad is a man', 'The verb should come last', 'Nothing, it is correct'],
              right: 0,
              why: 'Ahmad is a man, so the verb should be ذَهَبَ. The she ending ـَتْ goes with a woman.',
            },
            {
              do: 'Read the second card',
              ask: 'The card says دَخَلَ لَيْلَى الْمَكْتَب. Layla is a woman. Which verb mends it?',
              replies: ['دَخَلَتْ', 'دَخَلْتُ', 'دَخَلْنَا'],
              right: 0,
              why: 'Layla is she, so the verb takes ـَتْ: دَخَلَتْ لَيْلَى الْمَكْتَب.',
            },
            {
              do: 'Read the third card',
              ask: 'A woman wrote سَأَلْتُ الْمُعَلِّم. Whose voice is that?',
              replies: ['Only a man’s', 'A man’s or a woman’s: “I asked”', 'Only a woman’s'],
              right: 1,
              why: 'The I ending has no gender, so a man or a woman can say it. The slip would have been in a “you” form.',
            },
            { do: 'Ask Umm Khalil how she checks', see: 'She smiles: “I read aloud. If my tongue trips, my pen did too.” Reading aloud is the fastest proofreading there is.' },
          ],
          record: 'Write one sentence for each ending (he, she, I, you, we) using a verb from today.',
          after: 'You mended three. A drill like that is what makes the endings automatic.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I understood the lesson.”', accept: [...arabic('فهمت الدرس'), ...roman('fahimtu al-dars', 'fahimtu ad-dars', 'fahimtu d-dars')], hint: 'fahim- + the ending for I' } },
      { translate: { ask: 'Write in Arabic or romanization: “Layla entered the office.”', accept: [...arabic('دخلت ليلى المكتب', 'دخلت ليلى إلى المكتب'), ...roman('dakhalat laylā al-maktab', 'dakhalat laylā l-maktab')], hint: 'verb first, with the she ending' } },
      {
        listen: {
          text: 'دَخَلْتِ الْمَكْتَب',
          ask: 'Who entered the office?',
          replies: ['I did', 'You did, speaking to a woman', 'She did'],
          right: 1,
          why: 'The ending ـْتِ (-ti) is “you” to a woman. “I” is ـْتُ and “she” is ـَتْ.',
        },
      },
      {
        note: {
          prompt: 'Write the four check questions in your own words, then use them on one sentence you wrote this week.',
          example: 'Who? Man or woman? Verb first? Say it aloud.',
        },
      },
      { pause: PAUSE },
      { say: 'Good drilling. Next, was and was not under pressure, with real situations. شُكْرًا!' },
    ],
    recap: [
      'Past endings: stem for he, ـَتْ she, ـْتُ I, ـْتَ / ـْتِ you, ـْنَا we. The I ending has no gender.',
      'Check every past verb: who, man or woman, verb first, say it aloud.',
      'Lead with the verb for plain news. Starting with the person puts the stress on the person.',
      'Reading aloud is the quickest proofreading: if your tongue trips, your writing is off.',
    ],
    words: [
      { term: 'دَخَلَ (dakhala)', means: 'he entered', say: 'DA-kha-la' },
      { term: 'سَمِعَ (samiʿa)', means: 'he heard', say: 'SA-mi-ʿa' },
      { term: 'فَهِمَ (fahima)', means: 'he understood', say: 'FA-hi-ma' },
      { term: 'سَأَلَ (saʾala)', means: 'he asked', say: 'SA-ʾa-la' },
      { term: 'لَعِبَ (laʿiba)', means: 'he played', say: 'LA-ʿi-ba' },
      { term: 'دَخَلَتْ (dakhalat)', means: 'she entered', say: 'DA-kha-lat' },
      { term: 'فَهِمْتِ (fahimti)', means: 'you (f) understood', say: 'fa-HIM-ti' },
      { term: 'دَخَلْنَا (dakhalnā)', means: 'we entered', say: 'da-KHAL-naa' },
      { term: 'أَنَا (anā)', means: 'I', say: 'a-NAA' },
    ],
    homework: {
      deed: 'Record and check ten past-tense sentences with the four questions',
      how: '1. Write ten sentences about what you, a friend and your family did this week, using at least six different verbs. 2. Under each, mark the ending: he, she, I, you or we. 3. Run the four questions on every sentence and fix the slips in a different color. 4. Read all ten aloud into your phone and listen back once. 5. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab201-7',
    title: 'Was and was not under pressure: كان and لم, drilled',
    minutes: 13,
    goals: [
      'Say how things were with كَانَ for I, he, she and we, matching gender',
      'Say what did not happen with لَمْ and the present verb, and “was not” with لَمْ يَكُنْ',
      'Catch the three classic slips in was and did not',
    ],
    steps: [
      {
        say: 'Today we put كَانَ and لَمْ under pressure. First the whole set of “was,” so it is in your ear.',
        board: {
          title: 'كَانَ — the set',
          lines: [
            'I was   كُنْتُ',
            'you were (m)   كُنْتَ',
            'he was   كَانَ',
            'she was   كَانَتْ',
            'we were   كُنَّا',
          ],
        },
      },
      { say: 'After كَانَ the describing word ends in -an, written ـًا. For a woman it is ـَةً: a man says كُنْتُ مُتْعَبًا, a woman كُنْتُ مُتْعَبَةً.' },
      { say: 'The weather is masculine, so كَانَ الْجَوّ بَارِدًا. And “we” is كُنَّا: كُنَّا فِي الْمَكْتَب, “we were in the office.”' },
      { phrase: { text: 'كَانَتْ لَيْلَى سَعِيدَةً', say: 'kānat laylā saʿīdatan · KAA-nat LAY-laa sa-ʿEE-da-tan', means: 'Layla was happy' } },
      { phrase: { text: 'كَانَ الْجَوّ بَارِدًا أَمْس', say: 'kāna l-jaww bāridan ams · KAA-na l-JAWW BAA-ri-dan AMS', means: 'The weather was cold yesterday' } },
      { phrase: { text: 'كَانَ الْمَكْتَب بَعِيدًا', say: 'kāna l-maktab baʿīdan · KAA-na l-MAK-tab ba-ʿEE-dan', means: 'The office was far' } },
      { phrase: { text: 'كُنْتُ مَشْغُولًا', say: 'kuntu mashghūlan · KUN-tu mash-GHOO-lan', means: 'I was busy (a man speaking)' } },
      {
        say: 'Four new describing words for practice: far, near, busy and sick. You may know near already. Say each with its -an ending.',
        board: {
          title: 'Describing words with -an',
          lines: [
            'بَعِيدًا   baʿīdan — far',
            'قَرِيبًا   qarīban — near',
            'مَشْغُولًا   mashghūlan — busy',
            'مَرِيضًا   marīḍan — sick',
          ],
        },
      },
      {
        say: 'Now “was not.” The set is لَمْ plus the present of كَانَ, a short form that is easy to learn whole.',
        board: {
          title: 'لَمْ — was not',
          lines: [
            'I was not   لَمْ أَكُنْ',
            'he was not   لَمْ يَكُنْ',
            'she was not   لَمْ تَكُنْ',
            'we were not   لَمْ نَكُنْ',
            'you (m) were not   لَمْ تَكُنْ',
          ],
        },
      },
      { say: 'For other verbs, “did not” is لَمْ plus the present with a sukun on the end: لَمْ أَخْرُجْ, “I did not go out.” لَمْ نَفْتَحْ is “we did not open.”' },
      { say: 'Without vowel marks, لَمْ تَكُنْ can be “she was not” or “you (m) were not.” Context tells you, just as it did with the past endings.' },
      { say: 'After لَمْ يَكُنْ the describing word keeps its -an: لَمْ يَكُنْ جَائِعًا, “he was not hungry.” Never drop it just because it is negative.' },
      { phrase: { text: 'لَمْ أَخْرُجْ أَمْس', say: 'lam akhruj ams · lam AKH-ruj AMS', means: 'I did not go out yesterday' } },
      { phrase: { text: 'لَمْ تَكُنْ لَيْلَى فِي الْبَيْت', say: 'lam takun laylā fī l-bayt · lam ta-KUN LAY-laa fee l-BAYT', means: 'Layla was not at home' } },
      {
        say: 'Three classic slips: لَمْ with a past verb, a missing -an, and a word that does not match a woman. Learn to see them.',
        board: {
          title: 'Three slips to catch',
          lines: [
            'لَمْ خَرَجْتُ ✗   →   لَمْ أَخْرُجْ ✓',
            'كُنْتُ مُتْعَب ✗   →   كُنْتُ مُتْعَبًا ✓',
            'كَانَتْ لَيْلَى مُتْعَبًا ✗   →   مُتْعَبَةً ✓',
          ],
        },
      },
      { say: 'Real talk uses them together. Say why you were away: لَمْ أَكُنْ فِي الْبَيْت لِأَنِّي كُنْتُ مَشْغُولًا. “I was not at home because I was busy.”' },
      { say: 'To check your own work, ask two things. After لَمْ, is the verb present with a sukun? And does every describing word match its person and end in -an?' },
      { speak: { text: 'لَمْ أَكُنْ فِي الْبَيْت', say: 'lam akun fī l-bayt · lam a-KUN fee l-BAYT', means: 'I was not at home' } },
      { speak: { text: 'لَمْ أَفْهَمْ', say: 'lam afham · lam AF-ham', means: 'I did not understand' } },
      { speak: { text: 'كُنْتُ مَرِيضًا أَمْس', say: 'kuntu marīḍan ams · KUN-tu ma-REE-dan AMS', means: 'I was sick yesterday' } },
      {
        check: {
          ask: 'Layla was tired. Which sentence is right?',
          replies: ['كَانَتْ لَيْلَى مُتْعَبًا', 'كَانَ لَيْلَى مُتْعَبَةً', 'كَانَتْ لَيْلَى مُتْعَبَةً'],
          right: 2,
          why: 'Both the verb and the describing word match a woman: كَانَتْ and مُتْعَبَةً. The others mix he and she.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “We did not go out yesterday”?',
          replies: ['لَمْ نَخْرُجْ أَمْس', 'لَمْ خَرَجْنَا أَمْس', 'لَنْ نَخْرُجْ أَمْس'],
          right: 0,
          why: 'لَمْ takes the PRESENT verb with a sukun: لَمْ نَخْرُجْ. لَمْ with a past verb is wrong, and لَنْ would be “will not.”',
        },
      },
      {
        check: {
          ask: 'Which sentence means “She was not at home”?',
          replies: ['لَمْ يَكُنْ فِي الْبَيْت', 'لَمْ تَكُنْ فِي الْبَيْت', 'لَمْ أَكُنْ فِي الْبَيْت'],
          right: 1,
          why: 'For she, the present of كَانَ starts with ت: لَمْ تَكُنْ. لَمْ يَكُنْ is “he was not,” and لَمْ أَكُنْ is “I was not.”',
        },
      },
      {
        lab: {
          title: 'Yesterday’s notes',
          at: 2,
          intro: 'Come to the newsstand. Samir keeps small notes about yesterday. Some are slips. Read them and tell me what is wrong.',
          steps: [
            { do: 'Read the first note', see: 'It says: أَمْس كَانَ الْمَكْتَب مُغْلَقًا. “Yesterday the office was closed.” A fine sentence: كَانَ, then a describing word with -an.' },
            {
              do: 'Read the second note',
              ask: 'The note says لَمْ ذَهَبْتُ إِلَى الْمَكْتَب. How do you mend it?',
              replies: ['لَمْ أَذْهَبْ إِلَى الْمَكْتَب', 'لَنْ ذَهَبْتُ إِلَى الْمَكْتَب', 'كُنْتُ ذَهَبْتُ إِلَى الْمَكْتَب'],
              right: 0,
              why: 'After لَمْ comes the present verb with a sukun: لَمْ أَذْهَبْ, “I did not go.”',
            },
            {
              do: 'Read the third note',
              ask: 'The note says كَانَتْ سَارَة مَشْغُولًا. What is wrong?',
              replies: ['Nothing is wrong', 'Sara is a woman, so it should be مَشْغُولَةً', 'The verb should be كَانَ'],
              right: 1,
              why: 'The describing word matches the person. For a woman it takes ـَةً: مَشْغُولَةً.',
            },
            { do: 'Write your own note about yesterday', see: 'You write: لَمْ أَكُنْ فِي الْمَكْتَب لِأَنِّي كُنْتُ مَرِيضًا. Samir reads it twice and puts it on the board.' },
          ],
          record: 'Write three sentences about yesterday: one with كَانَ, one with لَمْ يَكُنْ or لَمْ أَكُنْ, one with لَمْ and another verb.',
          after: 'You are reading and mending Arabic now, not just repeating it.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “It was cold yesterday.”', accept: [...arabic('كان الجو باردا أمس', 'أمس كان الجو باردا'), ...roman('kāna l-jaw{w|} bāridan ams', 'kāna al-jaw{w|} bāridan ams', 'ams kāna l-jaw{w|} bāridan')], hint: 'kāna + the weather + cold with -an' } },
      { translate: { ask: 'Write in Arabic or romanization: “I was not at home because I was busy.”', accept: [...arabic('لم أكن في البيت لأني كنت مشغولا', 'لم أكن في البيت لأنني كنت مشغولا'), ...roman('lam akun fī l-bayt li-annī kuntu mashghūlan', 'lam akun fī al-bayt li-annī kuntu mashghūlan')], hint: 'lam akun … li-annī kuntu …' } },
      {
        listen: {
          text: 'لَمْ تَكُنْ لَيْلَى فِي الْمَكْتَب',
          ask: 'Where was Layla NOT?',
          replies: ['At home', 'At school', 'At the office'],
          right: 2,
          why: 'لَمْ تَكُنْ means “she was not,” and الْمَكْتَب is the office. So Layla was not at the office.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the three slips in was and did not, and how do you fix each?',
          look: ['present', 'an', 'woman', 'match'],
          model: 'لَمْ takes the present verb, not the past. A describing word after كَانَ ends in -an. For a woman, both the verb and the describing word match: كَانَتْ and ـَةً.',
        },
      },
      { pause: PAUSE },
      { say: 'Good pressure-testing. Next you put everything into a whole story. شُكْرًا!' },
    ],
    recap: [
      'كَانَ: كُنْتُ, كَانَ, كَانَتْ, كُنَّا, with the describing word in -an (ـَةً for a woman).',
      'لَمْ plus the present means did not: لَمْ أَخْرُجْ. For was not: لَمْ أَكُنْ, لَمْ يَكُنْ, لَمْ تَكُنْ.',
      'Three slips to catch: لَمْ with a past verb, a missing -an, a describing word that does not match.',
      'Real talk joins them: لَمْ أَكُنْ فِي الْبَيْت لِأَنِّي كُنْتُ مَشْغُولًا.',
    ],
    words: [
      { term: 'كُنْتُ (kuntu)', means: 'I was', say: 'KUN-tu' },
      { term: 'كَانَتْ (kānat)', means: 'she was', say: 'KAA-nat' },
      { term: 'لَمْ أَكُنْ (lam akun)', means: 'I was not', say: 'lam a-KUN' },
      { term: 'لَمْ تَكُنْ (lam takun)', means: 'she was not', say: 'lam ta-KUN' },
      { term: 'بَعِيد (baʿīd)', means: 'far', say: 'ba-ʿEED' },
      { term: 'مَشْغُول (mashghūl)', means: 'busy', say: 'mash-GHOOL' },
      { term: 'مَرِيض (marīḍ)', means: 'sick', say: 'ma-REED' },
      { term: 'أَخْرُجُ (akhruju)', means: 'I go out', say: 'AKH-ru-ju' },
      { term: 'مُغْلَق (mughlaq)', means: 'closed', say: 'mugh-LAQ' },
    ],
    homework: {
      deed: 'Write a two-day diary in Arabic: how it was, what did not happen',
      how: '1. Write about yesterday and the day before: four sentences each. 2. In each day use كَانَ with a describing word, لَمْ يَكُنْ or لَمْ أَكُنْ once, and لَمْ with another verb once. 3. Check the three slips: لَمْ with past, the -an, the matching. 4. Fix and rewrite the cleanest copy. 5. Read it aloud and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab201-8',
    title: 'Tell a whole story: start, middle, end, with reasons',
    minutes: 14,
    goals: [
      'Build a six-sentence story with verbs, كَانَ, order words and a reason',
      'Fix a story that has a slip in order, a reason or a gender',
      'Check your own story in four passes before sharing it',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the tools. Now you build with them. A good short story has a start, a middle and an end. Six sentences is plenty.',
        board: {
          title: 'ARAB 201 · A story in six lines',
          lines: [
            'Who and when: أَمْس, الْأُسْبُوع الْمَاضِي',
            'First: أَوَّلًا or عِنْدَمَا + a past verb',
            'Then: ثُمَّ, بَعْد ذَلِك',
            'Why: لِأَنَّ + an ending',
            'End: أَخِيرًا',
          ],
        },
      },
      {
        say: 'Here is one, about Layla’s day. Read it line by line. Notice how each little word does a job.',
        board: {
          title: 'Layla’s day',
          lines: [
            'أَمْس سَافَرَتْ لَيْلَى إِلَى الْقَاهِرَة.',
            'عِنْدَمَا وَصَلَتْ، كَانَ الْجَوّ حَارًّا.',
            'ثُمَّ جَلَسَتْ فِي الْمَطْعَم لِأَنَّهَا كَانَتْ جَائِعَةً.',
            'بَعْد ذَلِك شَرِبَتْ قَهْوَة.',
            'أَخِيرًا رَجَعَتْ إِلَى الْبَيْت.',
          ],
        },
      },
      { phrase: { text: 'أَمْس سَافَرَتْ لَيْلَى إِلَى الْقَاهِرَة', say: 'ams sāfarat laylā ilā l-qāhira · AMS SAA-fa-rat LAY-laa i-LAA l-QAA-hi-ra', means: 'Yesterday Layla traveled to Cairo' } },
      { phrase: { text: 'عِنْدَمَا وَصَلَتْ، كَانَ الْجَوّ حَارًّا', say: 'ʿindamā waṣalat, kāna l-jaww ḥārran · ʿin-DA-maa WA-sa-lat', means: 'When she arrived, the weather was hot' } },
      { phrase: { text: 'جَلَسَتْ فِي الْمَطْعَم لِأَنَّهَا كَانَتْ جَائِعَةً', say: 'jalasat fī l-maṭʿam li-annahā kānat jāʾiʿatan · JA-la-sat fee l-MAT-ʿam', means: 'She sat in the restaurant because she was hungry' } },
      { phrase: { text: 'أَخِيرًا رَجَعَتْ إِلَى الْبَيْت', say: 'akhīran rajaʿat ilā l-bayt · a-KHEE-ran RA-ja-ʿat i-LAA l-BAYT', means: 'Finally she returned home' } },
      { say: 'Without the little words, those are five separate facts. With them, it is a story. The order words are the glue.' },
      { say: 'Two more glue words. فَجْأَةً is “suddenly,” and أَيْضًا is “also.” Both end in -an, like the describing words. Use each once.' },
      { say: 'Why Layla’s story reads well: line one sets who and when, line two sets the scene with كَانَ, and the rest move the story on.' },
      { say: 'Start a story with a time and a verb: أَمْس سَافَرْتُ, or الْأُسْبُوع الْمَاضِي وَصَلْنَا. Or open with أَوَّلًا. Do not start with a long preface.' },
      { say: 'Keep each sentence short: one verb, one idea. Join with ثُمَّ and بَعْد ذَلِك, not with a dozen وَ in a row.' },
      {
        say: 'Now the part that makes you a writer: checking. Four common slips in stories. See how to find each one.',
        board: {
          title: 'Four slips in stories',
          lines: [
            'Two أَخِيرًا in one story',
            'لِأَنَّ + a bare verb: no ending',
            'A verb that does not match a woman',
            'All وَ, no order words: it reads as a list',
          ],
        },
      },
      {
        say: 'Check your story in four passes, one thing at a time. Trying to catch everything in one read means you catch nothing.',
        board: {
          title: 'Four passes',
          lines: [
            'Pass 1   a verb in every sentence',
            'Pass 2   every verb matches its doer',
            'Pass 3   every لِأَنَّ has an ending',
            'Pass 4   read it aloud once',
          ],
        },
      },
      { say: 'When you are not sure of a word, use a simpler one you know. A short, correct story beats a long, broken one every time.' },
      { say: 'One last habit: keep every story you have checked. A folder of corrected stories shows your progress, and you can reread it before a test.' },
      {
        check: {
          ask: 'Which order tells the story right?  A) أَخِيرًا رَجَعْنَا  B) أَوَّلًا وَصَلْنَا  C) ثُمَّ أَكَلْنَا',
          replies: ['B, C, A', 'A, B, C', 'C, B, A'],
          right: 0,
          why: 'أَوَّلًا is first (B), ثُمَّ is the next step (C), and أَخِيرًا closes the story (A).',
        },
      },
      { speak: { text: 'فَجْأَةً سَمِعْتُ رِسَالَة', say: 'fajʾatan samiʿtu risāla · faj-ʾA-tan sa-MIʿ-tu ri-SAA-la', means: 'Suddenly I heard a message' } },
      { speak: { text: 'ثُمَّ جَلَسْنَا فِي الْمَطْعَم', say: 'thumma jalasnā fī l-maṭʿam · THUM-ma ja-LAS-naa fee l-MAT-ʿam', means: 'Then we sat in the restaurant' } },
      { speak: { text: 'لِأَنَّ الْمَطْعَم كَانَ قَرِيبًا', say: 'li-anna l-maṭʿam kāna qarīban · li-AN-na l-MAT-ʿam KAA-na qa-REE-ban', means: 'Because the restaurant was near' } },
      {
        check: {
          ask: 'Which one has the slip?',
          replies: ['لِأَنِّي كُنْتُ مُتْعَبًا', 'لِأَنَّ كُنْتُ مُتْعَبًا', 'لِأَنَّهَا كَانَتْ مُتْعَبَةً'],
          right: 1,
          why: 'لِأَنَّ must be followed by a noun or an ending: لِأَنِّي, “because I.” A bare verb after it is the common mistake.',
        },
      },
      {
        check: {
          ask: 'You want “She sat in the restaurant because she was hungry.” Which reason fits?',
          replies: ['لِأَنَّهُ كَانَتْ جَائِعَةً', 'لِأَنَّهَا كَانَ جَائِعًا', 'لِأَنَّهَا كَانَتْ جَائِعَةً'],
          right: 2,
          why: 'Both the ending and the verb match a woman: لِأَنَّهَا كَانَتْ جَائِعَةً. The others mix he and she.',
        },
      },
      {
        lab: {
          title: 'The harder strips',
          at: 2,
          intro: 'Come to the newsstand. Samir has cut a longer story into strips, with a slip hidden among them. Put them in order and find the slip.',
          steps: [
            { do: 'Spread out the strips', see: 'Five strips: أَوَّلًا ذَهَبَ أَحْمَد إِلَى الْمَكْتَب. Then ثُمَّ فَتَحَ الْبَاب. Then عِنْدَمَا دَخَلَ، كَانَ الْمَكْتَب مُغْلَقًا. Then لِأَنَّ الْمُعَلِّم لَمْ يَكُنْ هُنَاك. Then أَخِيرًا رَجَعَ.' },
            {
              do: 'Find the strip that sets the moment',
              ask: 'Which strip uses عِنْدَمَا to set the moment?',
              replies: ['ثُمَّ فَتَحَ الْبَاب', 'عِنْدَمَا دَخَلَ، كَانَ الْمَكْتَب مُغْلَقًا', 'أَخِيرًا رَجَعَ'],
              right: 1,
              why: 'عِنْدَمَا means “when,” so that strip sets a moment: when he entered, the office was closed.',
            },
            {
              do: 'Find the slip in the reason strip',
              ask: 'The strip says لِأَنَّ الْمُعَلِّم لَمْ يَكُنْ هُنَاك. Is لِأَنَّ right?',
              replies: ['Yes: a noun follows it', 'No: it needs a verb', 'No: it should be ثُمَّ'],
              right: 0,
              why: 'The noun الْمُعَلِّم, “the teacher,” follows لِأَنَّ, so it is fine. The slip is a bare verb straight after لِأَنَّ.',
            },
            { do: 'Read the whole story back', see: 'The order works: first he went, then he opened the door, then he saw it was closed, then he returned. Samir says: “A good story has no loose ends.”' },
          ],
          record: 'Write your own five-strip story, each strip with a different glue word.',
          after: 'You built a story from strips, and found a slip as well.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “First I woke up, then I drank coffee.”', accept: [...arabic('أولا استيقظت ثم شربت قهوة', 'أولا استيقظت، ثم شربت القهوة'), ...roman('awwalan istayqaẓtu thumma sharibtu qahwa{|h}')], hint: 'awwalan … thumma …' } },
      { translate: { ask: 'Write in Arabic or romanization: “Finally she returned home.”', accept: [...arabic('أخيرا رجعت إلى البيت', 'أخيرا رجعت إلى المنزل'), ...roman('akhīran rajaʿat ilā l-bayt', 'akhīran rajaʿat ilā al-bayt', 'akhīran rajaʿat ilā l-manzil')], hint: 'akhīran + rajaʿ- with the she ending' } },
      {
        listen: {
          text: 'عِنْدَمَا وَصَلَتْ، كَانَ الْجَوّ حَارًّا',
          ask: 'Who arrived?',
          replies: ['I did', 'She did', 'We did'],
          right: 1,
          why: 'The ending ـَتْ on وَصَلَتْ is “she.” The weather was hot when she arrived.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you check a story before you share it? Name the four passes.',
          look: ['verb', 'match', 'ending', 'aloud'],
          model: 'Pass one: a verb in every sentence. Pass two: every verb matches its doer. Pass three: every لِأَنَّ has an ending. Pass four: read it aloud once.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now tell a story and check it. In unit 3 you take these skills to work. شُكْرًا!' },
    ],
    recap: [
      'A story has a start, a middle and an end: the time, order words, a reason and a finish.',
      'فَجْأَةً (suddenly) and أَيْضًا (also) are extra glue; use each sparingly.',
      'Four passes: a verb in every sentence, every verb matches, every لِأَنَّ has an ending, read it aloud.',
      'Slips to hunt: two أَخِيرًا, a bare verb after لِأَنَّ, a verb that does not match a woman.',
    ],
    words: [
      { term: 'فَجْأَةً (fajʾatan)', means: 'suddenly', say: 'faj-ʾA-tan' },
      { term: 'أَيْضًا (ayḍan)', means: 'also', say: 'AY-ḍan' },
      { term: 'سَافَرَتْ (sāfarat)', means: 'she traveled', say: 'SAA-fa-rat' },
      { term: 'وَصَلَتْ (waṣalat)', means: 'she arrived', say: 'WA-sa-lat' },
      { term: 'جَلَسَتْ (jalasat)', means: 'she sat', say: 'JA-la-sat' },
      { term: 'رَجَعَتْ (rajaʿat)', means: 'she returned', say: 'RA-ja-ʿat' },
      { term: 'الْقَاهِرَة (al-qāhira)', means: 'Cairo', say: 'al-QAA-hi-ra' },
      { term: 'جَائِعَة (jāʾiʿa)', means: 'hungry (f)', say: 'JAA-ʾi-ʿa' },
      { term: 'مُتْعَبَة (mutʿaba)', means: 'tired (f)', say: 'mut-ʿA-ba' },
    ],
    homework: {
      deed: 'Write and check a six-sentence true story in Arabic, in four passes',
      how: '1. Choose something true that happened to you in the past week. 2. Write six sentences: the time, a first step, two middle steps, one reason with لِأَنَّ, and an ending with أَخِيرًا. 3. Run the four passes, one at a time, and fix with a different color. 4. Read it aloud and record it. 5. Keep the clean copy: it is the first draft of your project later in this class.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab201-9',
    title: 'On the job: the front-desk incident note',
    minutes: 13,
    goals: [
      'Take a guest’s short story in Arabic and log it in order, as it was told',
      'Keep a log honest: what was said, not guesses, and when to call for help',
      'Hand the note to a supervisor in a short, clear email',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Here is a real one. You work the desk at a hotel, and a guest comes to you with a problem. Bilingual staff do exactly this.',
        board: {
          title: 'ARAB 201 · The front desk',
          lines: [
            'A guest tells you what happened, in Arabic',
            'You listen and ask short questions',
            'You write an incident note, in order',
            'You pass it to your supervisor',
          ],
        },
      },
      { say: 'Hotels, libraries, shops and front offices all keep a log like this. The guest’s story uses the past and كَانَ, from unit 1.' },
      {
        say: 'Here is the guest. Listen for the order of events and for what did NOT happen.',
        board: {
          title: 'The guest says',
          lines: [
            'فَقَدْتُ مِفْتَاحِي أَمْس.',
            'كُنْتُ فِي الْمَطْعَم.',
            'عِنْدَمَا خَرَجْتُ، لَمْ أَجِدْ مِفْتَاحِي.',
          ],
        },
      },
      { phrase: { text: 'فَقَدْتُ مِفْتَاحِي أَمْس', say: 'faqadtu miftāḥī ams · fa-QAD-tu mif-TAA-hee AMS', means: 'I lost my key yesterday' } },
      { phrase: { text: 'عِنْدَمَا خَرَجْتُ، لَمْ أَجِدْ مِفْتَاحِي', say: 'ʿindamā kharajtu, lam ajid miftāḥī · ʿin-DA-maa kha-RAJ-tu lam A-jid mif-TAA-hee', means: 'When I went out, I did not find my key' } },
      { say: 'Two things to notice. فَقَدَ is “he lost,” a sound verb. And مِفْتَاحِي is “my key”: the ـِي ending means “my,” as in أَخِي.' },
      { say: 'وَجَدَ, “found,” loses its و in the present, so “did not find” is لَمْ أَجِدْ. Learn it as a set, like لَمْ يَكُنْ.' },
      {
        say: 'Your log has fixed fields, so nothing gets lost. Fill each from what the guest SAID. A blank is better than a guess.',
        board: {
          title: 'The incident log',
          lines: [
            'Date and time   when you wrote it',
            'Who   guest and room number',
            'What happened   in order, 1, 2, 3',
            'What was done   by you, nothing more',
            'Next step   who follows up',
          ],
        },
      },
      { say: 'Ask short questions: مَا رَقْم الْغُرْفَة؟ is “What is the room number?” Write down his answers, not your idea of them.' },
      { phrase: { text: 'مَا رَقْم الْغُرْفَة؟', say: 'mā raqm al-ghurfa · MAA RAQM al-GHUR-fa', means: 'What is the room number?' } },
      { phrase: { text: 'أَيْنَ كُنْتَ أَمْس؟', say: 'ayna kunta ams · AY-na KUN-ta AMS', means: 'Where were you yesterday? (to a man)' } },
      {
        say: 'Three rules keep a log trustworthy. They are the same in a hotel, a clinic’s front office or a bank.',
        board: {
          title: 'Three rules of a good log',
          lines: [
            'Write what was said, not what you guess',
            'Keep the order the events happened in',
            'Share it only with the people who need it',
          ],
        },
      },
      { say: 'Privacy matters. A room number is private. Do not read it out loud in the lobby, and do not put it in a message to everyone.' },
      {
        say: 'Know your limits. For an injury, a threat, or anything legal or medical, get help at once. The board says whom to call.',
        board: {
          title: 'When not to go it alone',
          lines: [
            'Injury or illness   call for help at once',
            'A threat or a crime   supervisor, emergency number',
            'Legal or medical words   qualified interpreter',
            'Not sure of a word   say so, then ask',
          ],
        },
      },
      {
        say: 'Finish with a handoff. Four lines to the supervisor: who, what happened in order, what you did, and what is still open. Short beats long.',
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: Guest room key, 14 May, 10:20',
            'A guest says he lost his key yesterday.',
            'He was in the restaurant; he did not find it on leaving.',
            'I issued no new key. I took his name only.',
            'Open: your approval for a new key.',
          ],
        },
      },
      { say: 'Notice the email says “says.” You report what the guest told you. That one word keeps you honest.' },
      { speak: { text: 'مَا رَقْم الْغُرْفَة؟', say: 'mā raqm al-ghurfa · MAA RAQM al-GHUR-fa', means: 'What is the room number?' } },
      { speak: { text: 'لَمْ أَجِدْ مِفْتَاحِي', say: 'lam ajid miftāḥī · lam A-jid mif-TAA-hee', means: 'I did not find my key' } },
      { speak: { text: 'سَأَلْتُ الْمُدِير', say: 'saʾaltu l-mudīr · sa-ʾAL-tu l-mu-DEER', means: 'I asked the manager' } },
      {
        check: {
          ask: 'A guest says he lost his key yesterday. Which log line is right?',
          replies: [
            'Guest lost key; he is probably careless',
            'Guest says he lost his key yesterday; did not find it on leaving the restaurant',
            'Guest lost key and wants a free night',
          ],
          right: 1,
          why: 'Record what was said. “Careless” is a guess, and “wants a free night” was never said. A log is not the place for either.',
        },
      },
      {
        check: {
          ask: 'A guest starts talking fast about an injury in the lobby. What do you do?',
          replies: [
            'Tell him to come back tomorrow',
            'Translate what you can and decide alone',
            'Stay calm; call a supervisor, an interpreter, and emergency services if needed',
          ],
          right: 2,
          why: 'An injury is beyond a beginner’s Arabic and your role. Get help at once. Your job is to get the right people there fast.',
        },
      },
      {
        check: {
          ask: 'In what order should the log keep the guest’s story?',
          replies: ['The order the events happened in', 'The most dramatic part first', 'Only the ending'],
          right: 0,
          why: 'Events in order let the next person follow it. The Arabic order words you know, أَوَّلًا and ثُمَّ, help you hear the order.',
        },
      },
      {
        lab: {
          title: 'The incident log',
          at: 0,
          intro: 'Come to the demonstration table. A blank incident log lies here, and three guest notes. Fill in the log from the notes, field by field.',
          steps: [
            { do: 'Read the guest note', see: 'The note says: فَقَدْتُ مِفْتَاحِي أَمْس. كُنْتُ فِي الْمَطْعَم. عِنْدَمَا خَرَجْتُ، لَمْ أَجِدْ مِفْتَاحِي.' },
            {
              do: 'Fill “What happened”',
              ask: 'Which entry is right?',
              replies: ['He was careless with his key', 'He lost his key yesterday after being in the restaurant', 'Someone stole his key'],
              right: 1,
              why: 'It follows what he said: yesterday, the restaurant, did not find it on leaving. Careless and stolen are guesses.',
            },
            {
              do: 'Fill “What was done”',
              ask: 'You took his name and passed the note on. What do you write?',
              replies: ['Issued new key', 'Took name; passed note to supervisor; no key issued', 'Fixed the problem'],
              right: 1,
              why: 'Only what you really did. Writing a key issued when none was would make the log false.',
            },
            { do: 'Fill “Next step”', see: 'You write: supervisor to approve a replacement key. Then you sign and time the entry. The log is done in under two minutes.' },
          ],
          record: 'Write your own log for a small thing that happened to you yesterday, with the five fields.',
          after: 'A clear log is a kindness to the next person, and to you in a month.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I lost my key yesterday.”', accept: [...arabic('فقدت مفتاحي أمس', 'أمس فقدت مفتاحي'), ...roman('faqadtu miftāḥī ams', 'ams faqadtu miftāḥī')], hint: 'faqad- + the ending for I, then “my key”' } },
      { translate: { ask: 'Write in Arabic or romanization: “I did not find my key.”', accept: [...arabic('لم أجد مفتاحي'), ...roman('lam ajid miftāḥī')], hint: 'lam + the I form of the present of “find”' } },
      {
        listen: {
          text: 'عِنْدَمَا خَرَجْتُ، لَمْ أَجِدْ مِفْتَاحِي',
          ask: 'What happened when he went out?',
          replies: ['He found his key', 'He did not find his key', 'He opened the door'],
          right: 1,
          why: 'لَمْ أَجِدْ means “I did not find.” The moment is set by عِنْدَمَا خَرَجْتُ, “when I went out.”',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the five fields of an incident log and one rule that keeps it honest.',
          example: 'Date/time, who, what happened in order, what was done, next step. Write what was said, not guesses.',
        },
      },
      { pause: PAUSE },
      { say: 'You now log a guest’s story the way staff do. Next: reading a news item and summarizing it with its source. شُكْرًا!' },
    ],
    recap: [
      'A guest’s story in Arabic is the past and كَانَ: you hear the order, and what did not happen.',
      'An incident log has fixed fields: date and time, who, what happened in order, what was done, next step.',
      'Write what was said, never a guess. Share it only with those who need it. Call for help when it is not yours to handle.',
      'A handoff email is short: who, what happened, what you did, what is still open.',
    ],
    words: [
      { term: 'فَقَدَ (faqada)', means: 'he lost', say: 'FA-qa-da' },
      { term: 'وَجَدَ (wajada)', means: 'he found', say: 'WA-ja-da' },
      { term: 'لَمْ أَجِدْ (lam ajid)', means: 'I did not find', say: 'lam A-jid' },
      { term: 'مِفْتَاحِي (miftāḥī)', means: 'my key', say: 'mif-TAA-hee' },
      { term: 'غُرْفَة (ghurfa)', means: 'room', say: 'GHUR-fa' },
      { term: 'رَقْم (raqm)', means: 'number', say: 'RAQM' },
      { term: 'مُدِير (mudīr)', means: 'manager', say: 'mu-DEER' },
      { term: 'ضَيْف (ḍayf)', means: 'guest', say: 'DAYF' },
      { term: 'فُنْدُق (funduq)', means: 'hotel', say: 'FUN-duq' },
    ],
    homework: {
      deed: 'Write an incident log and a four-line handoff for a real small event',
      how: '1. Think of a small real problem from this week (a lost item, a late delivery, a broken thing). 2. Make a table or page with the five log fields. 3. Fill it with what actually happened, in order, with no guesses. 4. Write a four-line handoff email: who, what happened, what was done, what is open. 5. Send it to a friend or to yourself, and keep the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab201-10',
    title: 'On the job: a news item, summarized and sourced',
    minutes: 13,
    goals: [
      'Read a short Arabic news sentence and pick out who did what, where and when',
      'Fill a news log with the source, the date and how sure you are',
      'Report what a source said without turning it into fact',
    ],
    steps: [
      {
        say: 'Your manager at a media-monitoring desk asks for each Arabic item in three lines, with its source. Analysts and journalists do this daily.',
        board: {
          title: 'ARAB 201 · The news desk',
          lines: [
            'Read the item and find the verb',
            'Who did it? What? Where? When?',
            'Write the news log line, with the source',
            'Mark what you are sure of, and what not',
          ],
        },
      },
      { say: 'News is written in the past tense, mostly verb first. That is the pattern you have drilled: the verb, then the doer, then the place and the time.' },
      { say: 'A few verbs you know turn up in news all the time: وَصَلَ, سَافَرَ, فَتَحَ, خَرَجَ. Know the news verbs and half of each sentence is already read.' },
      {
        say: 'Here are four sample headlines. They are made up for practice. Find the verb and the doer in each.',
        board: {
          title: 'Four sample headlines',
          lines: [
            'وَصَلَ الْوَزِير إِلَى الْقَاهِرَة أَمْس',
            'سَافَرَ الْوَزِير إِلَى بَيْرُوت',
            'فَتَحَ الْوَزِير الْمَتْحَف أَمْس',
            'قَالَ الْمُدِير إِنَّ الْمَكْتَب مُغْلَق',
          ],
        },
      },
      { phrase: { text: 'وَصَلَ الْوَزِير إِلَى الْقَاهِرَة أَمْس', say: 'waṣala l-wazīr ilā l-qāhira ams · WA-sa-la l-wa-ZEER', means: 'The minister arrived in Cairo yesterday' } },
      { phrase: { text: 'فَتَحَ الْوَزِير الْمَتْحَف أَمْس', say: 'fataḥa l-wazīr l-matḥaf ams · FA-ta-ha l-wa-ZEER l-MAT-ḥaf AMS', means: 'The minister opened the museum yesterday' } },
      { say: 'قَالَ is “he said,” a very common news verb. قَالَ إِنَّ means “said that.” وَزِير is minister, and مَتْحَف is museum.' },
      { phrase: { text: 'قَالَ الْمُدِير إِنَّ الْمَكْتَب مُغْلَق', say: 'qāla l-mudīr inna l-maktab mughlaq · QAA-la l-mu-DEER IN-na l-MAK-tab mugh-LAQ', means: 'The manager said that the office is closed' } },
      { say: 'Look at that last one. The manager SAID it. That the office is closed is his claim, not a fact you can report. “Said” protects you.' },
      {
        say: 'Your news log has a column for each thing a reader needs. A spreadsheet is perfect: Excel or Google Sheets, one row an item.',
        board: {
          title: 'The news log (one row)',
          lines: [
            'Date and source   the page and the day',
            'Who   the doer in the sentence',
            'Did what   the verb, in English',
            'Where and when   as stated',
            'Sure?   yes, or what you did not understand',
          ],
        },
      },
      { say: 'Always write the source and the date. A reader needs to check it, and to know how fresh it is. A log line with no source is only an opinion.' },
      { say: 'Real headlines are sometimes shorter: some drop the verb or use the present. You will meet that in ARAB 301. Today we use full sentences.' },
      { phrase: { text: 'هَلْ قَرَأْتَ الْخَبَر؟', say: 'hal qaraʾta l-khabar · hal qa-RAʾ-ta l-KHA-bar', means: 'Did you read the news? (to a man)' } },
      {
        say: 'Here is the rule for what you do not understand: mark it. A flagged blank is useful. A confident wrong number can cause real harm.',
        board: {
          title: 'When you are not sure',
          lines: [
            'A name or a number you cannot read   flag it',
            'A word you guessed from its root   say “guess”',
            'Only one source   say “one source”',
            'Ask a fluent reader before it goes out',
          ],
        },
      },
      {
        say: 'The desk’s ethics are short: report what the source said, quote it accurately, say how sure you are, and correct mistakes fast.',
        board: {
          title: 'The summary, three lines',
          lines: [
            'Source: example news site, 14 May',
            'The minister arrived in Cairo yesterday, per the item.',
            'Not clear to me: the purpose of the trip.',
          ],
        },
      },
      { speak: { text: 'وَصَلَ الْوَزِير أَمْس', say: 'waṣala l-wazīr ams · WA-sa-la l-wa-ZEER AMS', means: 'The minister arrived yesterday' } },
      { speak: { text: 'قَالَ الْمُدِير', say: 'qāla l-mudīr · QAA-la l-mu-DEER', means: 'The manager said' } },
      { speak: { text: 'سَافَرَ الْوَزِير إِلَى بَيْرُوت', say: 'sāfara l-wazīr ilā bayrūt · SAA-fa-ra l-wa-ZEER i-LAA bay-ROOT', means: 'The minister traveled to Beirut' } },
      {
        check: {
          ask: 'You understood the verbs but not one number in an item. What do you write?',
          replies: [
            'Your best guess, so the summary looks complete',
            '“Number not clear to me; check the source,” and leave it marked',
            'Leave the number out and say nothing',
          ],
          right: 1,
          why: 'Flag what you did not understand. A guess looks complete but may be wrong, and a silent gap hides the problem.',
        },
      },
      {
        check: {
          ask: 'What does قَالَ الْمُدِير إِنَّ الْمَكْتَب مُغْلَق tell you?',
          replies: ['The manager closed the office', 'The office said the manager is closed', 'The manager said that the office is closed'],
          right: 2,
          why: 'قَالَ إِنَّ means “said that.” The manager is the one who said it, and “the office is closed” is what he said.',
        },
      },
      {
        check: {
          ask: 'Why write the source and the date for every item?',
          replies: ['So a reader can check it and see how fresh it is', 'So the log looks longer', 'Because Arabic law requires it'],
          right: 0,
          why: 'Source and date let anyone verify the item and judge how current it is. That is basic honesty in any news work.',
        },
      },
      {
        lab: {
          title: 'Samir’s cutting board',
          at: 2,
          intro: 'Come to the newsstand. Samir has three clippings on the board. Make a news log line for each, and flag anything you cannot be sure of.',
          steps: [
            { do: 'Read the first clipping', see: 'It says: فَتَحَ الْوَزِير الْمَتْحَف أَمْس. Verb: فَتَحَ, opened. Doer: the minister. What: the museum. When: yesterday. Easy, and no number to flag.' },
            {
              do: 'Read the second clipping',
              ask: 'The clipping says وَصَلَ الْوَزِير إِلَى الْقَاهِرَة أَمْس. Which log line is right?',
              replies: ['Minister arrived in Cairo yesterday, per the item', 'Minister is staying in Cairo for a week', 'Minister left Cairo yesterday'],
              right: 0,
              why: 'Only what the sentence says: arrived, in Cairo, yesterday. A week’s stay was never mentioned.',
            },
            {
              do: 'Read the third clipping',
              ask: 'It says قَالَ الْمُدِير إِنَّ الْمَكْتَب مُغْلَق. How do you log it?',
              replies: ['Office is closed', 'Manager said the office is closed', 'Manager closed the office'],
              right: 1,
              why: 'The manager said it. Your log keeps who said it, so the reader knows the claim is his.',
            },
            { do: 'Add the date and source to each line', see: 'You add the page, the day and “example site.” Samir reads them over and says: “Now a stranger could check every one.”' },
          ],
          record: 'Write the three log lines in a table with the columns of the news log.',
          after: 'Three items, three sourced lines. That is a morning’s work at a news desk.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The minister arrived yesterday.”', accept: [...arabic('وصل الوزير أمس', 'وصل الوزير أمس.'), ...roman('waṣala l-wazīr ams', 'waṣala al-wazīr ams')], hint: 'waṣala + the minister + yesterday' } },
      { translate: { ask: 'Write in Arabic or romanization: “The manager said that the office is closed.”', accept: [...arabic('قال المدير إن المكتب مغلق'), ...roman('qāla l-mudīr inna l-maktab mughlaq', 'qāla al-mudīr inna al-maktab mughlaq')], hint: 'qāla … inna … then the office is closed' } },
      {
        listen: {
          text: 'وَصَلَ الْوَزِير إِلَى الْقَاهِرَة',
          ask: 'Where did the minister arrive?',
          replies: ['Beirut', 'Cairo', 'The museum'],
          right: 1,
          why: 'الْقَاهِرَة is Cairo. إِلَى means “to,” and وَصَلَ is “arrived.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between “the manager said the office is closed” and “the office is closed”?',
          look: ['said', 'source', 'claim', 'fact'],
          model: 'The first reports a claim and who made it. The second states a fact you may not know. A news log keeps “said,” and notes its source and date.',
        },
      },
      { pause: PAUSE },
      { say: 'Good work at the desk. Next case: a customer’s story and a help-desk ticket. شُكْرًا!' },
    ],
    recap: [
      'News is mostly verb first: the verb, then who, then where and when.',
      'قَالَ إِنَّ means “said that”: you report the claim and who made it, not a fact.',
      'A news log row holds the date and source, who, did what, where and when, and how sure you are.',
      'Flag what you do not understand. A flagged blank is safer than a confident guess.',
    ],
    words: [
      { term: 'قَالَ (qāla)', means: 'he said', say: 'QAA-la' },
      { term: 'قَالَ إِنَّ (qāla inna)', means: 'he said that', say: 'QAA-la IN-na' },
      { term: 'وَزِير (wazīr)', means: 'minister', say: 'wa-ZEER' },
      { term: 'مَتْحَف (matḥaf)', means: 'museum', say: 'MAT-ḥaf' },
      { term: 'جَرِيدَة (jarīda)', means: 'newspaper', say: 'ja-REE-da' },
      { term: 'خَبَر (khabar)', means: 'news, a piece of news', say: 'KHA-bar' },
      { term: 'مَصْدَر (maṣdar)', means: 'source', say: 'MAS-dar' },
      { term: 'بَيْرُوت (bayrūt)', means: 'Beirut', say: 'bay-ROOT' },
      { term: 'سَافَرَ (sāfara)', means: 'he traveled', say: 'SAA-fa-ra' },
    ],
    homework: {
      deed: 'Keep a news log of three Arabic items, with source, date and doubts',
      how: '1. Open an Arabic news site and choose a neutral topic: sport, culture, weather or travel. 2. Pick three short items. 3. In a spreadsheet or a table, give each a row: date, source and link, who, did what, where and when, and a Sure? column. 4. Write one English summary line for each, using “said” for anything a person claimed. 5. In the Sure? column, mark every word or number you guessed or did not understand.',
      link: 'https://www.bbc.com/arabic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab201-11',
    title: 'On the job: a customer’s story and the help-desk ticket',
    minutes: 13,
    goals: [
      'Read a customer’s short complaint in Arabic and pick out its facts in order',
      'Fill a help-desk ticket with facts only, and mark what is not stated',
      'Write a reply that is kind, honest and promises only what you can do',
    ],
    steps: [
      {
        say: 'Case three. You are on the support team of an online shop with customers in Arabic-speaking countries. A message arrives. Your job is the ticket.',
        board: {
          title: 'ARAB 201 · The help desk',
          lines: [
            'Read the customer’s message',
            'Pick out the facts, in order',
            'Fill the ticket; mark what is not stated',
            'Reply kindly, promise only what is yours',
          ],
        },
      },
      {
        say: 'Here is the message. Read it as a story: when, what happened, how it was, how the customer felt.',
        board: {
          title: 'The customer writes',
          lines: [
            'طَلَبْتُ كِتَابًا الْأُسْبُوع الْمَاضِي.',
            'أَمْس وَصَلَ الصُّنْدُوق.',
            'عِنْدَمَا فَتَحْتُ الصُّنْدُوق، كَانَ فَارِغًا.',
            'لَمْ أَكُنْ سَعِيدًا.',
          ],
        },
      },
      { phrase: { text: 'طَلَبْتُ كِتَابًا الْأُسْبُوع الْمَاضِي', say: 'ṭalabtu kitāban al-usbūʿ al-māḍī · ta-LAB-tu ki-TAA-ban', means: 'I ordered a book last week' } },
      { phrase: { text: 'عِنْدَمَا فَتَحْتُ الصُّنْدُوق، كَانَ فَارِغًا', say: 'ʿindamā fataḥtu ṣ-ṣundūq, kāna fārighan · ʿin-DA-maa fa-TAH-tu ṣ-ṣun-DOOQ', means: 'When I opened the box, it was empty' } },
      { say: 'Every tool from unit 1 is here. طَلَبَ is “he ordered.” صُنْدُوق is box. فَارِغ is “empty,” with its -an after كَانَ. And لَمْ أَكُنْ is “I was not.”' },
      {
        say: 'Now the ticket. Each field is filled from the message, in order. If a thing is not in the message, you write “not stated.” You do not invent it.',
        board: {
          title: 'The help-desk ticket',
          lines: [
            'Customer   order number only, no extra data',
            'What happened   1, 2, 3, in order',
            'Customer’s words   one line, quoted',
            'Wants   not stated: ask',
            'Next step   who, by when',
          ],
        },
      },
      { say: 'Fill it for this customer: ordered a book last week; the box arrived yesterday; on opening, it was empty; he was not happy.' },
      { say: 'What he WANTS is not stated: a refund or a new book? Ask. Do not decide it for him.' },
      { say: 'Tone matters. A customer who was not happy wants to be heard first. Say sorry for his experience, not for a fault you have not checked.' },
      { phrase: { text: 'مَا رَقْم الطَّلَب؟', say: 'mā raqm aṭ-ṭalab · MAA RAQM aṭ-ṭa-LAB', means: 'What is the order number?' } },
      { phrase: { text: 'الطَّلَب لَمْ يَصِلْ', say: 'aṭ-ṭalab lam yaṣil · aṭ-ṭa-LAB lam ya-SIL', means: 'The order did not arrive' } },
      { say: 'One more verb to learn whole. وَصَلَ, arrived, drops its و in the present: لَمْ يَصِلْ is “did not arrive,” as لَمْ أَجِدْ is “did not find.”' },
      {
        say: 'Now the reply. A good one has three parts: thank, say sorry without blaming, say the next step. Use a template a fluent colleague has checked.',
        board: {
          title: 'A good reply',
          lines: [
            'شُكْرًا.   Thank you.',
            'أَنَا آسِف.   I am sorry.',
            'مَا رَقْم الطَّلَب؟   What is the order number?',
            'I have passed this to my team lead.',
          ],
        },
      },
      {
        say: 'Honesty rules for support. Do not promise what you do not decide: refunds, dates or fault. Do not blame anyone. Do not share data.',
        board: {
          title: 'Rules of the help desk',
          lines: [
            'Facts only; “not stated” is a fact',
            'No promise you cannot keep',
            'No blame: not the customer, not the courier',
            'Share only the data a colleague needs',
          ],
        },
      },
      { say: 'If the customer’s Arabic is beyond you, tell your team lead and have a fluent colleague read it. A wrong guess can cost a customer.' },
      { speak: { text: 'أَنَا آسِف', say: 'anā āsif · a-NAA AA-sif', means: 'I am sorry (a man speaking)' } },
      { speak: { text: 'مَا رَقْم الطَّلَب؟', say: 'mā raqm aṭ-ṭalab · MAA RAQM aṭ-ṭa-LAB', means: 'What is the order number?' } },
      { speak: { text: 'كَانَ الصُّنْدُوق فَارِغًا', say: 'kāna ṣ-ṣundūq fārighan · KAA-na ṣ-ṣun-DOOQ FAA-ri-ghan', means: 'The box was empty' } },
      {
        check: {
          ask: 'The message says عِنْدَمَا فَتَحْتُ الصُّنْدُوق، كَانَ فَارِغًا. What is the fact?',
          replies: [
            'The customer did not open the box',
            'The box was open when it arrived',
            'When the customer opened the box, it was empty',
          ],
          right: 2,
          why: 'عِنْدَمَا sets the moment of opening, and كَانَ فَارِغًا says it was empty then. Nothing says who emptied it.',
        },
      },
      {
        check: {
          ask: 'Which reply stays within a support agent’s honest limits?',
          replies: [
            '“We will refund you today.”',
            '“I am sorry. I have noted it and passed it to my team lead for the next step.”',
            '“It is probably the courier’s fault.”',
          ],
          right: 1,
          why: 'You cannot promise a refund you do not control, and blame is a guess. Saying what you did and what comes next is true and kind.',
        },
      },
      {
        check: {
          ask: 'The ticket has a field “What the customer wants,” but the message does not say. What goes there?',
          replies: ['“Not stated: ask the customer”', 'A refund, because that is usual', 'Nothing, silently blank'],
          right: 0,
          why: 'Writing “not stated: ask” is a fact, and it tells the next person what to do. A guess or a silent blank would not.',
        },
      },
      {
        lab: {
          title: 'The ticket desk',
          at: 1,
          intro: 'Come to the coffee corner, where Umm Khalil keeps a ticket stack. Two messages came in. Make a ticket for each, with facts only.',
          steps: [
            { do: 'Read the first message', see: 'It says: طَلَبْتُ كِتَابًا الْأُسْبُوع الْمَاضِي. الطَّلَب لَمْ يَصِلْ. Facts: ordered last week; the order did not arrive.' },
            {
              do: 'Fill “What happened”',
              ask: 'Which entry is right?',
              replies: ['Order never sent; shop at fault', 'Customer ordered last week; says the order did not arrive', 'Courier lost the order'],
              right: 1,
              why: 'It keeps what he said. “Never sent,” “shop at fault” and “courier lost it” are conclusions nobody has checked yet.',
            },
            {
              do: 'Fill “Next step”',
              ask: 'What is an honest next step?',
              replies: ['Promise a refund today', 'Ask the order number; team lead to check the shipment', 'Tell him to wait a month'],
              right: 1,
              why: 'Asking for the order number and passing it on are things you can really do. A refund or a month is not yours to decide.',
            },
            { do: 'Write the reply', see: 'You write: شُكْرًا. أَنَا آسِف. مَا رَقْم الطَّلَب؟ and, in English, that you have passed it to your team lead. Umm Khalil nods.' },
          ],
          record: 'Write a ticket for a small real problem of yours, with the five fields.',
          after: 'Two tickets, facts only. That is the habit that makes a support team trusted.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The box was empty.”', accept: [...arabic('كان الصندوق فارغا'), ...roman('kāna ṣ-ṣundūq fārighan', 'kāna al-ṣundūq fārighan', 'kāna as-sundūq fārighan', 'kāna s-sundūq fārighan', 'kāna al-sundūq fārighan')], hint: 'kāna + the box + empty with -an' } },
      { translate: { ask: 'Write in Arabic or romanization: “I ordered a book last week.”', accept: [...arabic('طلبت كتابا الأسبوع الماضي'), ...roman('ṭalabtu kitāban al-usbūʿ al-māḍī', 'ṭalabtu kitāban l-usbūʿ l-māḍī')], hint: 'ṭalab- + the ending for I + a book with -an' } },
      {
        listen: {
          text: 'الطَّلَب لَمْ يَصِلْ',
          ask: 'What is the customer’s problem?',
          replies: ['The order was empty', 'The order did not arrive', 'The order came early'],
          right: 1,
          why: 'لَمْ يَصِلْ means “did not arrive.” الطَّلَب is the order.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a ticket say “not stated” instead of a guess? Give an example.',
          look: ['guess', 'fact', 'ask', 'stated'],
          model: '“Not stated” is true and tells the next person to ask. A guess, such as a refund the customer never asked for, can start the wrong fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Ticket by ticket, you build trust. Last case: a shop notice, checked by a second reader. شُكْرًا!' },
    ],
    recap: [
      'A customer’s message is a story: when, what happened, how it was, how they felt. Read it for the facts in order.',
      'A ticket holds facts only. If something is not in the message, write “not stated: ask.”',
      'A good reply thanks, apologizes without blame and names the next step you can really do.',
      'لَمْ يَصِلْ, “did not arrive,” is a set to learn whole, like لَمْ أَجِدْ.',
    ],
    words: [
      { term: 'طَلَبَ (ṭalaba)', means: 'he ordered, he requested', say: 'TA-la-ba' },
      { term: 'طَلَب (ṭalab)', means: 'an order, a request', say: 'TA-lab' },
      { term: 'صُنْدُوق (ṣundūq)', means: 'box', say: 'sun-DOOQ' },
      { term: 'فَارِغ (fārigh)', means: 'empty', say: 'FAA-righ' },
      { term: 'لَمْ يَصِلْ (lam yaṣil)', means: 'did not arrive', say: 'lam ya-SIL' },
      { term: 'آسِف (āsif)', means: 'sorry (m)', say: 'AA-sif' },
      { term: 'كِتَاب (kitāb)', means: 'book', say: 'ki-TAAB' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
      { term: 'الْأُسْبُوع الْمَاضِي (al-usbūʿ al-māḍī)', means: 'last week', say: 'al-us-BOOʿ al-MAA-dee' },
    ],
    homework: {
      deed: 'Write a help-desk ticket and a three-part reply for a real problem',
      how: '1. Think of a real small problem you had with a purchase or service. 2. Write it as the customer would, in three short sentences (in English, or in Arabic with the sentences from today). 3. Fill a ticket with the five fields; write “not stated” where it is. 4. Write a reply with three parts: thanks, sorry without blame, one honest next step. 5. Check that nothing promises what you cannot decide. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab201-12',
    title: 'On the job: a shop notice, checked by a second reader',
    minutes: 13,
    goals: [
      'Draft a short Arabic notice and test it by translating it back',
      'Build a small glossary that records where each word came from',
      'Know what a beginner may translate, and when a certified translator is needed',
    ],
    steps: [
      {
        say: 'Last case of the unit. A shop owner wants an Arabic notice: closed yesterday, open today, sorry. It is a short job, but it is still a job.',
        board: {
          title: 'ARAB 201 · The notice',
          lines: [
            'Read the brief: who reads it, and why',
            'Draft it in short, plain sentences',
            'Test it: translate it back',
            'A fluent reader checks it before it is posted',
          ],
        },
      },
      {
        say: 'Here is a draft. It uses what you know: كَانَ, the past, and a happy present. Read it and say it.',
        board: {
          title: 'Draft notice',
          lines: [
            'كَانَ الْمَتْجَر مُغْلَقًا أَمْس.',
            'أَنَا آسِف.',
            'الْمَتْجَر مَفْتُوح الْيَوْم.',
            'نَفْتَح غَدًا أَيْضًا.',
          ],
        },
      },
      { phrase: { text: 'كَانَ الْمَتْجَر مُغْلَقًا أَمْس', say: 'kāna l-matjar mughlaqan ams · KAA-na l-MAT-jar mugh-LA-qan AMS', means: 'The shop was closed yesterday' } },
      { phrase: { text: 'الْمَتْجَر مَفْتُوح الْيَوْم', say: 'al-matjar maftūḥ al-yawm · al-MAT-jar maf-TOOH al-YAWM', means: 'The shop is open today' } },
      { phrase: { text: 'أَنَا آسِف', say: 'anā āsif · a-NAA AA-sif', means: 'I am sorry (a man speaking)' } },
      { phrase: { text: 'نَفْتَح غَدًا أَيْضًا', say: 'naftaḥ ghadan ayḍan · NAF-taḥ GHA-dan AY-ḍan', means: 'We open tomorrow too' } },
      { say: 'مَتْجَر is shop, the place of trade, from ت ج ر. الْيَوْم is today, and نَفْتَح is the “we” form of the present: we open. Roots again: ف ت ح, opening.' },
      {
        say: 'Now test it. Cover the Arabic and translate your draft back into English from your own ear. Compare with the owner’s brief. Any gap is a problem.',
        board: {
          title: 'Back-translation',
          lines: [
            'Owner asked:   closed yesterday, sorry, open today',
            'Your Arabic back:   the shop was closed yesterday',
            'Compare:   “sorry” is there, “open today” is there',
            'A gap or a surprise = fix the Arabic',
          ],
        },
      },
      { say: 'It catches real errors: a word guessed from its root and wrong, a wrong person, a missing piece. Do it the next day, with fresh eyes.' },
      { say: 'A woman writing the apology uses آسِفَة, with the feminine ending. A notice speaks for the shop, so ask the owner who is speaking.' },
      {
        say: 'Keep a glossary: each word, its root, where you found it, and who checked it. When the notice changes, you will be fast and consistent.',
        board: {
          title: 'The glossary sheet',
          lines: [
            'English   shop',
            'Arabic   مَتْجَر',
            'Root   ت ج ر',
            'Source   dictionary entry, or a person',
            'Checked by   name, date',
          ],
        },
      },
      { say: 'Wiktionary and a good Arabic dictionary give the root and meaning. Write down which one. “I found it somewhere” is not a source.' },
      {
        say: 'The second reader is not optional. A notice carries the shop’s name. A fluent reader, ideally a native speaker, must see it fresh.',
        board: {
          title: 'Before it goes up',
          lines: [
            'Send the Arabic and the English together',
            'Ask: is it natural, and is anything wrong?',
            'Fix what they say; note it in the glossary',
            'Only then print and post it',
          ],
        },
      },
      {
        say: 'Know the edge of your skill. A checked shop notice is a fair beginner’s job. A contract, a medical form or a court paper is not.',
        board: {
          title: 'What a beginner may translate',
          lines: [
            'A shop sign or a notice, checked   yes',
            'A friend’s casual message   yes, with care',
            'A legal or immigration paper   no: certified translator',
            'A medical form or consent   no: qualified interpreter',
          ],
        },
      },
      { say: 'Translators keep to a few ethics: be accurate, keep what you read confidential, and refuse work beyond your skill. They apply to you too.' },
      { speak: { text: 'كَانَ الْمَتْجَر مُغْلَقًا', say: 'kāna l-matjar mughlaqan · KAA-na l-MAT-jar mugh-LA-qan', means: 'The shop was closed' } },
      { speak: { text: 'نَفْتَح غَدًا', say: 'naftaḥ ghadan · NAF-taḥ GHA-dan', means: 'We open tomorrow' } },
      { speak: { text: 'تَرْجَمْتُ الرِّسَالَة', say: 'tarjamtu r-risāla · tar-JAM-tu r-ri-SAA-la', means: 'I translated the message' } },
      {
        check: {
          ask: 'What is back-translation for?',
          replies: [
            'To catch lost meaning: translate your Arabic back into English and compare',
            'To make the notice longer',
            'To avoid asking anyone to check it',
          ],
          right: 0,
          why: 'Going back to English shows whether the Arabic still says what the owner asked. Gaps and surprises show up at once.',
        },
      },
      {
        check: {
          ask: 'Who should check an Arabic notice before it is posted at a shop?',
          replies: [
            'Nobody, if you studied hard',
            'Only the owner, who does not read Arabic',
            'A fluent reader, ideally a native speaker, who sees it fresh',
          ],
          right: 2,
          why: 'A learner’s Arabic can be understandable and still wrong. A fluent reader hears what is odd, and it protects the shop.',
        },
      },
      {
        check: {
          ask: 'A client asks you to translate a legal contract. What do you say?',
          replies: [
            '“I will do my best, send it.”',
            '“I cannot do this. A certified translator is needed for legal documents.”',
            '“I will finish it tonight.”',
          ],
          right: 1,
          why: 'A mistake in a legal paper can hurt the client. Saying it is beyond your skill, and pointing to a certified translator, is the honest answer.',
        },
      },
      {
        lab: {
          title: 'The notice desk',
          at: 0,
          intro: 'Come to the demonstration table. A draft notice lies here, with a glossary sheet beside it. Test the draft, then mend it.',
          steps: [
            { do: 'Read the draft aloud', see: 'It says: كَانَ الْمَتْجَر مُغْلَقًا أَمْس. الْمَتْجَر مَفْتُوح الْيَوْم. You read it twice. It sounds natural to you.' },
            {
              do: 'Translate it back',
              ask: 'Which is your back-translation?',
              replies: ['The shop was closed yesterday. The shop is open today.', 'The shop will close yesterday. The shop opened today.', 'The shop was open yesterday and is closed today.'],
              right: 0,
              why: 'كَانَ … مُغْلَقًا is “was closed,” and مَفْتُوح الْيَوْم is “is open today.” The other two scramble the days.',
            },
            {
              do: 'Compare with the owner’s brief',
              ask: 'The owner also wanted “sorry.” What do you do?',
              replies: ['Nothing; it is close enough', 'Add أَنَا آسِف and test again', 'Delete the second line'],
              right: 1,
              why: 'A missing piece is exactly what back-translation finds. Add the apology, and test the whole notice again.',
            },
            { do: 'Fill the glossary', see: 'You add مَتْجَر, root ت ج ر, from a dictionary entry, and leave “checked by” blank until a fluent reader looks. Honest, and useful.' },
          ],
          record: 'Write a four-line notice in English, an Arabic draft, and a back-translation from memory the next day.',
          after: 'Draft, test, check: the cycle every translator uses.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The shop was closed yesterday.”', accept: [...arabic('كان المتجر مغلقا أمس', 'أمس كان المتجر مغلقا'), ...roman('kāna l-matjar mughlaqan ams', 'kāna al-matjar mughlaqan ams', 'ams kāna l-matjar mughlaqan')], hint: 'kāna + the shop + closed with -an' } },
      { translate: { ask: 'Write in Arabic or romanization: “The shop is open today.”', accept: [...arabic('المتجر مفتوح اليوم'), ...roman('al-matjar maftūḥ al-yawm', 'al-matjar maftūḥ alyawm')], hint: 'the shop + the “done” pattern of ف ت ح + today' } },
      {
        listen: {
          text: 'نَفْتَح غَدًا',
          ask: 'When does the shop open?',
          replies: ['Yesterday', 'Today', 'Tomorrow'],
          right: 2,
          why: 'غَدًا means “tomorrow,” and نَفْتَح is “we open.” So: we open tomorrow.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the cycle for any translation job: three steps, and who checks.',
          example: 'Draft in short sentences, translate it back, send to a fluent reader, then fix and post.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now worked a desk, a news log, a ticket and a notice. Unit 4 is yours: one real project, in four sittings. شُكْرًا!' },
    ],
    recap: [
      'A short notice is a beginner’s job once it is tested and checked: draft, back-translate, glossary, second reader.',
      'Back-translation shows gaps and surprises: cover the Arabic, translate it back, compare with the brief.',
      'A glossary records each word, its root, its source and who checked it.',
      'Legal, medical and immigration papers need a certified translator or a qualified interpreter, not a beginner.',
    ],
    words: [
      { term: 'مَتْجَر (matjar)', means: 'shop, store', say: 'MAT-jar' },
      { term: 'الْيَوْم (al-yawm)', means: 'today', say: 'al-YAWM' },
      { term: 'غَدًا (ghadan)', means: 'tomorrow', say: 'GHA-dan' },
      { term: 'نَفْتَح (naftaḥ)', means: 'we open', say: 'NAF-taḥ' },
      { term: 'تَرْجَمَ (tarjama)', means: 'he translated', say: 'TAR-ja-ma' },
      { term: 'تَرْجَمَة (tarjama)', means: 'a translation', say: 'tar-JA-ma' },
      { term: 'مُتَرْجِم (mutarjim)', means: 'translator', say: 'mu-TAR-jim' },
      { term: 'آسِف (āsif)', means: 'sorry (m)', say: 'AA-sif' },
      { term: 'مُغْلَق (mughlaq)', means: 'closed', say: 'mugh-LAQ' },
    ],
    homework: {
      deed: 'Draft a bilingual notice, back-translate it, and get a fluent reader’s check',
      how: '1. Write a three-line notice in English for a real or pretend place: a club room, a shop, your door. 2. Draft it in Arabic with the sentences you know. 3. Build a glossary row for every Arabic word: English, Arabic, root, source, checked by. 4. The next day, cover the Arabic and translate it back; compare with your English and fix gaps. 5. Send it to a fluent Arabic speaker (a teacher, a tutor or a language partner) and record what they correct. Share no private details.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab201-13',
    title: 'Your project: plan a true story in Arabic',
    minutes: 13,
    goals: [
      'Choose a small true story and map it as short facts in order',
      'Pick the verbs and words you will use, and the reader it is for',
      'Say what “done” looks like and put four sittings in your calendar',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. One project in four lessons: tell a true story in Arabic, have a fluent reader check it, and keep it. You end with something to show.',
        board: {
          title: 'ARAB 201 · Your project: a Story Pack',
          lines: [
            'Lesson 13   plan it',
            'Lesson 14   write it and record it',
            'Lesson 15   check it and improve it',
            'Lesson 16   finish it and show it',
          ],
        },
      },
      { say: 'Why a story? It uses everything you have learned: roots, the past, كَانَ, لَمْ and the order words. And real people enjoy a true story.' },
      {
        say: 'Step one is choosing. Pick something true and small from your life: a trip, a day, a meal, a mistake. Six to eight sentences, not your whole life.',
        board: {
          title: 'Choose well',
          lines: [
            'True, and yours',
            'Small: one day or one event',
            'Something you can say with words you know',
            'Something you do not mind sharing',
          ],
        },
      },
      { say: 'Mind your privacy. Leave out names, addresses and anything you would not post in public. A fluent reader will see the whole thing.' },
      { phrase: { text: 'هَذِهِ قِصَّتِي', say: 'hādhihi qiṣṣatī · HAA-dhi-hi qis-SA-tee', means: 'This is my story' } },
      { phrase: { text: 'هَذَا مَشْرُوعِي', say: 'hādhā mashrūʿī · HAA-dhaa mash-ROO-ʿee', means: 'This is my project' } },
      { phrase: { text: 'الْأُسْبُوع الْمَاضِي سَافَرْتُ إِلَى الْقَاهِرَة', say: 'al-usbūʿ al-māḍī sāfartu ilā l-qāhira · al-us-BOOʿ al-MAA-dee', means: 'Last week I traveled to Cairo' } },
      { phrase: { text: 'أَوَّلًا، ثُمَّ، أَخِيرًا', say: 'awwalan, thumma, akhīran · aw-WA-lan, THUM-ma, a-KHEE-ran', means: 'First, then, finally' } },
      {
        say: 'Now the facts. Before any Arabic, write the story as short English facts, in order. This is your plan. The Arabic comes next lesson.',
        board: {
          title: 'The story map',
          lines: [
            'When and where',
            'The first thing that happened',
            'Two or three more steps',
            'One reason (لِأَنَّ)',
            'The ending (أَخِيرًا)',
          ],
        },
      },
      {
        say: 'Here is a sample plan. A short Saturday: nothing grand, and all of it speakable with what you know.',
        board: {
          title: 'A sample plan',
          lines: [
            'Last Saturday: I woke up late (اِسْتَيْقَظْتُ)',
            'Then I went to the market (ذَهَبْتُ)',
            'When I arrived, it was closed (كَانَ مُغْلَقًا)',
            'Why: it was a holiday (لِأَنَّ)',
            'Finally I bought bread at the bakery',
          ],
        },
      },
      { say: 'Now choose your words. For each fact ask: which verb, which noun? Pick verbs you know. Look up only what you must, and note each word’s root.' },
      { say: 'A good rule: at most one new word a sentence. A story packed with new words is a story packed with mistakes.' },
      { say: 'Decide who it is for. A friend who reads Arabic, a tutor, a language partner. Name them now, so your project has a real reader waiting.' },
      {
        say: 'Set a finish line. Say what “done” looks like. If you cannot say it, you will never be done.',
        board: {
          title: 'What “done” looks like',
          lines: [
            'A story of six to eight sentences',
            'A recording of you reading it',
            'A copy checked by a fluent reader',
            'A page with the Arabic, the English and eight roots',
          ],
        },
      },
      { say: 'Then the calendar: four sittings, one for each lesson. Put them in now, even short ones. A project with no dates is a wish.' },
      { say: 'The biggest risk is a project too big. Cut it down until it feels almost too easy. You can always add a sentence later.' },
      { speak: { text: 'هَذِهِ قِصَّتِي', say: 'hādhihi qiṣṣatī · HAA-dhi-hi qis-SA-tee', means: 'This is my story' } },
      { speak: { text: 'هَذَا مَشْرُوعِي', say: 'hādhā mashrūʿī · HAA-dhaa mash-ROO-ʿee', means: 'This is my project' } },
      { speak: { text: 'أَوَّلًا، اِسْتَيْقَظْتُ', say: 'awwalan, istayqaẓtu · aw-WA-lan, is-tay-QAZ-tu', means: 'First, I woke up' } },
      {
        check: {
          ask: 'Which story is a good size for this project?',
          replies: ['My whole year at college', 'One Saturday at the market, in six sentences', 'Everything I know about my family'],
          right: 1,
          why: 'Small and finishable. One event gives you six to eight sentences you can write, record and have checked in four sittings.',
        },
      },
      {
        check: {
          ask: 'What do you write in the plan BEFORE any Arabic?',
          replies: ['The facts in English, in order', 'A long Arabic draft', 'The recording'],
          right: 0,
          why: 'Facts first keep you from translating word for word. You build each Arabic sentence from patterns you know, one fact at a time.',
        },
      },
      {
        check: {
          ask: 'You find a story you love, but it needs fifteen words you do not know. What do you do?',
          replies: ['Use them all and look each one up', 'Choose a simpler story with words you know', 'Let a translation app write it'],
          right: 1,
          why: 'One new word a sentence is the limit. A simpler story you can truly write is worth more than a grand one you cannot.',
        },
      },
      {
        lab: {
          title: 'The story-map table',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has three story ideas written on cards. Tell me which can become a good project.',
          steps: [
            { do: 'Read the first card', see: 'It says: “My trip to the market last Saturday.” Small, true, one event, words you already know.' },
            {
              do: 'Read the second card',
              ask: 'The card says “The history of my town, with dates.” Is it a good project?',
              replies: ['Yes, it is easy', 'No: it needs far more words than you know', 'Yes, if you copy from a website'],
              right: 1,
              why: 'It needs history words and dates you do not have yet. Copying would not be your story. Pick something you lived.',
            },
            {
              do: 'Read the third card',
              ask: 'The card says “The day my phone broke.” What is the first thing to write in the plan?',
              replies: ['The Arabic sentences', 'The facts in order, in English', 'The recording'],
              right: 1,
              why: 'Start with the facts in order: when, what happened, why, the ending. Arabic comes from that map.',
            },
            { do: 'Choose your own', see: 'You pick one. Umm Khalil says: “Good. Say it in six sentences to a friend today, in English, and you will know it is the right size.”' },
          ],
          record: 'Write your own story idea in one line and its six facts in order, in English.',
          after: 'A small story, well chosen, is half the project done.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “This is my story.”', accept: [...arabic('هذه قصتي'), ...roman('hādhihi qiṣṣatī')], hint: 'hādhihi + story + my' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is my project.”', accept: [...arabic('هذا مشروعي'), ...roman('hādhā mashrūʿī')], hint: 'hādhā + project + my' } },
      {
        listen: {
          text: 'هَذَا مَشْرُوعِي',
          ask: 'What does the speaker say this is?',
          replies: ['My project', 'My house', 'My book'],
          right: 0,
          why: 'مَشْرُوعِي is “my project.” The ـِي ending means “my.”',
        },
      },
      {
        note: {
          prompt: 'Write your story idea in one line, then the six facts in order, in English. Name the reader it is for.',
          example: 'Last Saturday’s trip to the market: woke late; went; it was closed; holiday; bakery; home. For: my tutor.',
        },
      },
      { pause: PAUSE },
      { say: 'The plan is the map. Next lesson you write the Arabic and record it. شُكْرًا!' },
    ],
    recap: [
      'Choose a story that is true, small and yours: six to eight sentences, words you mostly know.',
      'Plan in English first: the facts in order, one reason, an ending. Arabic comes from the map.',
      'Name the reader and what “done” looks like: the story, a recording, a checked copy and a page.',
      'Put four sittings in your calendar. A project with no dates is a wish.',
    ],
    words: [
      { term: 'قِصَّتِي (qiṣṣatī)', means: 'my story', say: 'qis-SA-tee' },
      { term: 'مَشْرُوع (mashrūʿ)', means: 'project', say: 'mash-ROOʿ' },
      { term: 'مَشْرُوعِي (mashrūʿī)', means: 'my project', say: 'mash-ROO-ʿee' },
      { term: 'خُطَّة (khuṭṭa)', means: 'plan', say: 'KHUT-ta' },
      { term: 'فِكْرَة (fikra)', means: 'idea', say: 'FIK-ra' },
      { term: 'بِدَايَة (bidāya)', means: 'beginning', say: 'bi-DAA-ya' },
      { term: 'نِهَايَة (nihāya)', means: 'end', say: 'ni-HAA-ya' },
      { term: 'قَارِئ (qāriʾ)', means: 'reader', say: 'QAA-riʾ' },
      { term: 'صَدِيق (ṣadīq)', means: 'friend', say: 'sa-DEEQ' },
    ],
    homework: {
      deed: 'Make your Story Pack plan: story, six facts, words, reader, dates',
      how: '1. Choose one small true story from your own life. 2. Write its six facts in order in English: when and where, the first thing, two or three steps, one reason, the ending. 3. List the Arabic verbs and nouns you will use, with the root of each. 4. Name your reader (a tutor, a friend or a language partner). 5. Write what “done” looks like and put four sittings in your calendar. Keep the sheet: it is the first page of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab201-14',
    title: 'Your project: write it, say it, record it',
    minutes: 13,
    goals: [
      'Turn each planned fact into one clear Arabic sentence, verb first',
      'Use dictionaries and apps to look, not to write for you',
      'Record a slow, clear reading and save every version',
    ],
    steps: [
      {
        say: 'Today you write. Your plan is the map, so write the Arabic from it, one fact at a time. One fact, one sentence.',
        board: {
          title: 'ARAB 201 · Write from the plan',
          lines: [
            'One fact, one sentence',
            'Verb first, with its ending',
            'Order words at the front',
            'A reason with لِأَنَّ and an ending',
            'Short and plain',
          ],
        },
      },
      { say: 'Do not translate word for word from English. Build each sentence from patterns you know: verb and ending, then the doer, then the place or time.' },
      {
        say: 'A worked case. Fact: “Yesterday I woke up tired.” The verb اِسْتَيْقَظَ becomes اِسْتَيْقَظْتُ for I. How it was: كُنْتُ مُتْعَبًا. Join with وَ.',
        board: {
          title: 'Fact to sentence',
          lines: [
            'Fact: Yesterday I woke up tired',
            'Verb: اِسْتَيْقَظَ → اِسْتَيْقَظْتُ',
            'How it was: كُنْتُ مُتْعَبًا',
            'Join with وَ',
            'أَمْس اِسْتَيْقَظْتُ وَكُنْتُ مُتْعَبًا.',
          ],
        },
      },
      { phrase: { text: 'أَمْس اِسْتَيْقَظْتُ وَكُنْتُ مُتْعَبًا', say: 'ams istayqaẓtu wa-kuntu mutʿaban · AMS is-tay-QAZ-tu wa-KUN-tu mut-ʿA-ban', means: 'Yesterday I woke up and I was tired' } },
      { phrase: { text: 'كَتَبْتُ قِصَّتِي', say: 'katabtu qiṣṣatī · KA-tab-tu qis-SA-tee', means: 'I wrote my story' } },
      { say: 'Look up a word only when you must. Search it, read its root and pattern, and write down which dictionary you used. One source is a guess.' },
      { say: 'A translation app can help you check a word. But it makes mistakes in Arabic, especially in verb endings. Use it to look, not to write.' },
      {
        say: 'Set up your workspace so nothing is lost. Type with an Arabic keyboard or write by hand and photograph it. Save a new copy each sitting.',
        board: {
          title: 'Set up',
          lines: [
            'Add an Arabic keyboard to your phone or computer',
            'Type, or write by hand and take a photo',
            'Save each sitting: story-v1, story-v2',
            'Keep the plan sheet beside it',
          ],
        },
      },
      { say: 'Then rest. Leave the draft for an hour or a day. You will see slips in the morning that were invisible at night.' },
      { say: 'Now say it. Read your draft aloud, slowly. Where you stumble, the sentence is too long or a word is wrong. Fix it, and say it again.' },
      { phrase: { text: 'قَرَأْتُ قِصَّتِي', say: 'qaraʾtu qiṣṣatī · qa-RAʾ-tu qis-SA-tee', means: 'I read my story' } },
      { phrase: { text: 'سَجَّلْتُ قِصَّتِي', say: 'sajjaltu qiṣṣatī · saj-JAL-tu qis-SA-tee', means: 'I recorded my story' } },
      {
        say: 'Recording is simple. A quiet room, your phone’s voice memo, the phone a hand’s length from your mouth. Read slowly, make two takes, keep the best.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room, no music',
            'Phone a hand’s length away',
            'Read slowly: clear beats fast',
            'Two takes; keep the better',
            'Name it with the date',
          ],
        },
      },
      { say: 'Do not aim to sound perfect. Aim to be clear. A slow, clear recording beats a fast, muddy one every time.' },
      { say: 'Keep the text beside the recording. In the next lesson a fluent reader will hear both, and the text tells them what you meant to say.' },
      { speak: { text: 'كَتَبْتُ قِصَّتِي', say: 'katabtu qiṣṣatī · KA-tab-tu qis-SA-tee', means: 'I wrote my story' } },
      { speak: { text: 'سَجَّلْتُ قِصَّتِي', say: 'sajjaltu qiṣṣatī · saj-JAL-tu qis-SA-tee', means: 'I recorded my story' } },
      { speak: { text: 'قَرَأْتُ قِصَّتِي', say: 'qaraʾtu qiṣṣatī · qa-RAʾ-tu qis-SA-tee', means: 'I read my story' } },
      {
        check: {
          ask: 'Which sentence says “Yesterday I woke up and I was tired”?',
          replies: ['أَمْس اِسْتَيْقَظَ وَكَانَ مُتْعَبًا', 'أَمْس اِسْتَيْقَظْتُ وَكُنْتُ مُتْعَبًا', 'أَمْس لَمْ أَسْتَيْقِظْ وَكُنْتُ مُتْعَبًا'],
          right: 1,
          why: 'For I, both verbs take the I ending: اِسْتَيْقَظْتُ and كُنْتُ. The first is he, and the third says “I did not wake up.”',
        },
      },
      {
        check: {
          ask: 'Why not translate word for word from English?',
          replies: ['It is slower than typing', 'Arabic builds sentences from patterns, so word for word comes out wrong', 'Dictionaries do not allow it'],
          right: 1,
          why: 'Verb endings, verb-first order and the roots all work differently. Build each sentence from patterns you know instead.',
        },
      },
      {
        check: {
          ask: 'Which recording habit is best?',
          replies: ['Read as fast as you can', 'Record with music playing', 'Read slowly in a quiet room and keep the better of two takes'],
          right: 2,
          why: 'A reader needs to hear each ending. Slow and clear in a quiet room gives them that, and two takes lets you keep the best.',
        },
      },
      {
        lab: {
          title: 'The sentence workbench',
          at: 0,
          intro: 'Come to the demonstration table. Three plan facts are laid out. Turn each into an Arabic sentence, and spot the one with a slip.',
          steps: [
            { do: 'Take the first fact', see: 'It says: “Then I went to the market.” Verb: ذَهَبَ. For I: ذَهَبْتُ. With the order word: ثُمَّ ذَهَبْتُ إِلَى السُّوق.' },
            {
              do: 'Take the second fact',
              ask: 'The fact is “When I arrived, it was closed.” Which is right?',
              replies: ['عِنْدَمَا وَصَلْتُ، كَانَ مُغْلَقًا', 'عِنْدَمَا وَصَلْتُ، لَمْ كَانَ مُغْلَقًا', 'لِأَنَّ وَصَلْتُ، كَانَ مُغْلَقًا'],
              right: 0,
              why: 'عِنْدَمَا sets the moment, with a past verb, then كَانَ and the describing word with -an. لِأَنَّ gives a reason.',
            },
            {
              do: 'Take the third fact',
              ask: 'The fact is “I did not buy bread.” Which draft has a slip?',
              replies: ['لَمْ أَشْتَرِ خُبْزًا', 'لَمْ اِشْتَرَيْتُ خُبْزًا', 'لَمْ أَشْتَرِ الْخُبْز'],
              right: 1,
              why: 'The middle one puts لَمْ before a past verb. After لَمْ the present is needed: لَمْ أَشْتَرِ, “I did not buy.”',
            },
            { do: 'Read your three sentences aloud', see: 'They sound like a story now: ثُمَّ ذَهَبْتُ … عِنْدَمَا وَصَلْتُ … You read once, stumble once, and fix the sentence that tripped you.' },
          ],
          record: 'Write the Arabic for your first three facts, and mark any word you looked up and where.',
          after: 'You are writing from the plan now, not from English. That is the skill.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I wrote my story.”', accept: [...arabic('كتبت قصتي'), ...roman('katabtu qiṣṣatī')], hint: 'katab- + the ending for I + my story' } },
      { translate: { ask: 'Write in Arabic or romanization: “I recorded my story.”', accept: [...arabic('سجلت قصتي'), ...roman('sajjaltu qiṣṣatī')], hint: 'sajjal- + the ending for I + my story' } },
      {
        listen: {
          text: 'قَرَأْتُ قِصَّتِي أَمْس',
          ask: 'What did the speaker do yesterday?',
          replies: ['Wrote his story', 'Read his story', 'Lost his story'],
          right: 1,
          why: 'قَرَأْتُ is “I read,” and أَمْس is “yesterday.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn one planned fact into one Arabic sentence?',
          look: ['verb', 'ending', 'patterns', 'fact'],
          model: 'Find the verb for the fact and give it the right ending for who did it. Put the verb first, add the doer, place or time, and use an order word or لِأَنَّ with an ending where the plan needs one.',
        },
      },
      { pause: PAUSE },
      { say: 'You have a draft and a recording. Next lesson it meets a real reader. شُكْرًا!' },
    ],
    recap: [
      'Write one sentence for each planned fact, built from patterns: a verb with its ending, then the doer, place or time.',
      'Dictionaries and apps are for looking things up, not for writing the story. Note which source you used.',
      'Save every sitting as a new version, and rest the draft before checking it.',
      'Record slowly in a quiet room, make two takes, keep the better, and keep the text beside it.',
    ],
    words: [
      { term: 'كَتَبْتُ (katabtu)', means: 'I wrote', say: 'KA-tab-tu' },
      { term: 'قَرَأْتُ (qaraʾtu)', means: 'I read', say: 'qa-RAʾ-tu' },
      { term: 'سَجَّلَ (sajjala)', means: 'he recorded', say: 'SAJ-ja-la' },
      { term: 'تَسْجِيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
      { term: 'مُسَوَّدَة (musawwada)', means: 'a draft', say: 'mu-saw-WA-da' },
      { term: 'نُسْخَة (nuskha)', means: 'a copy', say: 'NUS-kha' },
      { term: 'صَوْت (ṣawt)', means: 'voice, sound', say: 'SAWT' },
      { term: 'بَطِيء (baṭīʾ)', means: 'slow', say: 'ba-TEEʾ' },
      { term: 'وَاضِح (wāḍiḥ)', means: 'clear', say: 'WAA-ḍiḥ' },
    ],
    homework: {
      deed: 'Write your six-to-eight-sentence draft in Arabic and record a first take',
      how: '1. Open your plan sheet. 2. Write one Arabic sentence for each fact, using verbs you know; mark the endings with vowel marks. 3. Include one عِنْدَمَا sentence, one لِأَنَّ with an ending, one كَانَ and one لَمْ. 4. Save it as story-v1. 5. The next day, read it aloud, fix what trips you, save story-v2, and record one slow clear take on your phone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab201-15',
    title: 'Your project: check it, ask a reader, improve it',
    minutes: 14,
    goals: [
      'Check a draft three ways: your own passes, a dictionary, a fluent reader',
      'Ask a reader well, safely, and log every correction with its why',
      'Revise and re-record, and see the difference',
    ],
    steps: [
      {
        say: 'Today your story meets the world. There are three kinds of checking, and you need all three.',
        board: {
          title: 'ARAB 201 · Three checks',
          lines: [
            'You: the four passes',
            'A tool: a dictionary and its root',
            'A person: a fluent reader',
            'Then you fix, and do it again',
          ],
        },
      },
      { say: 'First, you. Run the four passes on your draft: a verb in every sentence, every verb matching, every لِأَنَّ with an ending, then read it aloud.' },
      { say: 'Second, the dictionary. Check each word against its root, its pattern and its meaning. Mark the ones you are unsure of, and ask about those.' },
      { say: 'Third, a person. You cannot see what you do not know. A fluent reader hears what is unnatural, even when it is grammatical.' },
      {
        say: 'Ask well. A good request is short, specific and kind. People help more when it is easy to say yes.',
        board: {
          title: 'Asking a reader well',
          lines: [
            'Say your level: a beginner-intermediate learner',
            'Send the text and the recording together',
            'Ask: what is wrong or sounds unnatural?',
            'Give a date, and say thank you',
            'Share no private details',
          ],
        },
      },
      { say: 'Where to find a reader: a teacher, a tutor, a classmate or friend who speaks Arabic, or a language-exchange partner online.' },
      { say: 'Stay safe. Keep it online, keep private details out, and if you ever meet someone from the internet, do it in public and tell a friend first.' },
      { say: 'Offer something back. A language exchange goes both ways: offer to check their English, or to help in some other small way.' },
      {
        say: 'When corrections come, log each one: before, after and why. Then sort them. The sorting is where you learn.',
        board: {
          title: 'The correction log',
          lines: [
            'Before   لَمْ ذَهَبْتُ',
            'After   لَمْ أَذْهَبْ',
            'Why   لَمْ takes the present verb',
            'Type   a slip I know',
            'Next   write three more with لَمْ',
          ],
        },
      },
      {
        say: 'Three types. A slip you know: you could have caught it. A gap: you did not know it yet. A matter of style: it was possible but not natural.',
        board: {
          title: 'Sort each correction',
          lines: [
            'A slip I know   practice it',
            'A gap   learn it, add it to my list',
            'Style   possible, but the reader prefers another',
          ],
        },
      },
      { say: 'Do not argue. If you do not see why, ask “why?” once. Sometimes two ways are fine. The reader will say which sounds more natural.' },
      { phrase: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ · hal HAA-dhaa sa-HEEH', means: 'Is this correct?' } },
      { phrase: { text: 'شُكْرًا عَلَى التَّصْحِيح', say: 'shukran ʿalā t-taṣḥīḥ · SHUK-ran ʿa-LAA t-tas-HEEH', means: 'Thanks for the correction' } },
      { say: 'Roots again. صَحِيح is correct, صَحَّحَ is “he corrected,” and تَصْحِيح is a correction: all ص ح ح. A خَطَأ, a mistake, has its own root, خ ط أ.' },
      { phrase: { text: 'هَذَا خَطَأ', say: 'hādhā khaṭaʾ · HAA-dhaa kha-TAʾ', means: 'This is a mistake' } },
      { phrase: { text: 'صَحَّحْتُ الْقِصَّة', say: 'ṣaḥḥaḥtu l-qiṣṣa · sah-HAH-tu l-QIS-sa', means: 'I corrected the story' } },
      { say: 'Then revise: rewrite with every correction, save as story-v3, and compare it with v2. Count the changes. That count is your progress.' },
      { say: 'Re-record the corrected version. Play your first and second takes back to back. Hearing the gain is a real reward.' },
      { speak: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ · hal HAA-dhaa sa-HEEH', means: 'Is this correct?' } },
      { speak: { text: 'شُكْرًا عَلَى التَّصْحِيح', say: 'shukran ʿalā t-taṣḥīḥ · SHUK-ran ʿa-LAA t-tas-HEEH', means: 'Thanks for the correction' } },
      { speak: { text: 'صَحَّحْتُ الْقِصَّة', say: 'ṣaḥḥaḥtu l-qiṣṣa · sah-HAH-tu l-QIS-sa', means: 'I corrected the story' } },
      {
        check: {
          ask: 'A reader corrects three of your verb endings. What is the best next step?',
          replies: ['Argue that your version was fine', 'Note each correction and why, fix the story, and re-record', 'Throw the story away'],
          right: 1,
          why: 'Log before, after and why, then rewrite and re-record. Corrections are the gift you asked for.',
        },
      },
      {
        check: {
          ask: 'Which belongs in your message to a reader?',
          replies: ['Your level, the text and recording, a date, and thanks', 'Your address, so they can reply by post', 'Only “check this”'],
          right: 0,
          why: 'A clear, polite request makes it easy to help, and keeping private details out keeps you safe.',
        },
      },
      {
        check: {
          ask: 'The reader writes “correct, but we would say it another way.” How do you sort that?',
          replies: ['A slip I know', 'Style: possible but not the most natural', 'A gap: the grammar was wrong'],
          right: 1,
          why: 'The grammar was fine; the reader just prefers another phrasing. Note it as style and use it next time if you like.',
        },
      },
      {
        lab: {
          title: 'The correction table',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has three corrected sentences. Sort each correction, as you will with your own.',
          steps: [
            { do: 'Read the first correction', see: 'Before: كَانَتْ لَيْلَى مَشْغُولًا. After: كَانَتْ لَيْلَى مَشْغُولَةً. The reader wrote: “Layla is a woman.”' },
            {
              do: 'Sort the first correction',
              ask: 'The describing word did not match a woman. How do you sort it?',
              replies: ['Style', 'A slip you know: you learned the matching in lesson 7', 'A gap you could not have known'],
              right: 1,
              why: 'You met this exactly in unit 2. It is a slip you could have caught with the four passes.',
            },
            {
              do: 'Read the second correction',
              ask: 'Before: لِأَنَّ كُنْتُ مُتْعَبًا. After: لِأَنِّي كُنْتُ مُتْعَبًا. What is the lesson?',
              replies: ['لِأَنَّ needs an ending after it', 'Never use لِأَنَّ', 'مُتْعَبًا is the wrong word'],
              right: 0,
              why: 'After لِأَنَّ comes a noun or an ending such as لِأَنِّي. That is pass three of the four passes.',
            },
            { do: 'Write the next step', see: 'You write: practice لِأَنَّ with endings, three sentences. Umm Khalil smiles: “A correction you write down is a lesson you keep.”' },
          ],
          record: 'Write your own correction log for any sentence you have been corrected on, with before, after, why and type.',
          after: 'Sorting corrections turns mistakes into a plan.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Is this correct?”', accept: [...arabic('هل هذا صحيح؟'), ...roman('hal hādhā ṣaḥīḥ')], hint: 'hal + this + correct' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is a mistake.”', accept: [...arabic('هذا خطأ'), ...roman('hādhā khaṭaʾ', 'hādhā khaṭa')], hint: 'hādhā + the word for a mistake' } },
      {
        listen: {
          text: 'هَذَا صَحِيح',
          ask: 'What did the reader say?',
          replies: ['It is a mistake', 'It is correct', 'It is too long'],
          right: 1,
          why: 'صَحِيح means “correct.” A خَطَأ would be a mistake.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you need a fluent reader as well as a dictionary and your own checking?',
          look: ['natural', 'cannot see', 'reader', 'unnatural'],
          model: 'You cannot see what you do not know. A dictionary checks words, but a fluent reader hears what is unnatural or wrong in a whole sentence, even when each word is real.',
        },
      },
      { pause: PAUSE },
      { say: 'You have checked, asked and improved. One lesson left: finish it and show it. شُكْرًا!' },
    ],
    recap: [
      'Check three ways: your own four passes, a dictionary for roots and meaning, and a fluent reader.',
      'Ask a reader with your level, the text and recording, a date and thanks. Share no private details.',
      'Log each correction (before, after, why, type) and sort it: a slip, a gap, or style.',
      'Revise, re-record and compare: the count of changes is your progress.',
    ],
    words: [
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct, right', say: 'sa-HEEH' },
      { term: 'صَحَّحَ (ṣaḥḥaḥa)', means: 'he corrected', say: 'SAH-ha-ha' },
      { term: 'تَصْحِيح (taṣḥīḥ)', means: 'a correction', say: 'tas-HEEH' },
      { term: 'خَطَأ (khaṭaʾ)', means: 'a mistake', say: 'kha-TAʾ' },
      { term: 'أَرْسَلَ (arsala)', means: 'he sent', say: 'AR-sa-la' },
      { term: 'قَارِئ (qāriʾ)', means: 'reader', say: 'QAA-riʾ' },
      { term: 'هَذَا (hādhā)', means: 'this (m)', say: 'HAA-dhaa' },
      { term: 'عَلَى (ʿalā)', means: 'on, for', say: 'ʿa-LAA' },
    ],
    homework: {
      deed: 'Get your story checked by a fluent reader and log every correction',
      how: '1. Run the four passes on story-v2 and check each word in a dictionary. 2. Write a short message: your level, thanks in advance, a date, no private details. 3. Send the text and your recording to a fluent reader: a teacher, a tutor, a friend or a language-exchange partner. 4. Log each correction: before, after, why, and type. 5. Rewrite as story-v3, re-record, and keep both recordings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab201-16',
    title: 'Your project: finish it, show it, say it in an interview',
    minutes: 13,
    goals: [
      'Assemble a finished Story Pack and keep it where you can find it',
      'Describe your Arabic honestly on a résumé or portfolio page',
      'Tell the project in thirty seconds, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish and you show. A finished project is one you could hand to a stranger and it would make sense.',
        board: {
          title: 'ARAB 201 · The finished pack',
          lines: [
            'One page: the Arabic, with the English under it',
            'Eight words, each with its root',
            'Your recording',
            'A note: checked by, and the date',
          ],
        },
      },
      { say: 'Lay out the page: a title and date, the story with each Arabic sentence and its English under it, then the word chart, then the link to the recording.' },
      { say: 'Add one honest line about what you learned and what is still hard for you. Teachers and employers trust that line.' },
      {
        say: 'Keep it. One folder holds the final text, the recording, the correction log and the earlier versions. If it is not in a folder, it is lost.',
        board: {
          title: 'Where to keep it',
          lines: [
            'A folder: story-pack',
            'Final text, final recording, correction log',
            'Earlier versions, so you can see the growth',
            'A backup copy in a second place',
          ],
        },
      },
      { say: 'To show it, share a document or folder link. Set it to view only, leave out private details, and share it only where you are happy for it to be seen.' },
      { phrase: { text: 'كَتَبْتُ قِصَّة', say: 'katabtu qiṣṣa · KA-tab-tu QIS-sa', means: 'I wrote a story' } },
      { phrase: { text: 'سَجَّلْتُ قِصَّتِي', say: 'sajjaltu qiṣṣatī · saj-JAL-tu qis-SA-tee', means: 'I recorded my story' } },
      { phrase: { text: 'أَرْسَلْتُ الْقِصَّة', say: 'arsaltu l-qiṣṣa · ar-SAL-tu l-QIS-sa', means: 'I sent the story' } },
      {
        say: 'On a résumé one line is enough. Be exact about your level, and say what you did.',
        board: {
          title: 'A résumé line',
          lines: [
            'Languages: Arabic, beginner-intermediate (studying)',
            'Wrote and recorded a short story about past events;',
            'corrected with a fluent reader, then revised',
          ],
        },
      },
      { say: 'Claim only what is true. Never write “fluent.” If you take an official test, list its name and your score. Until then, say what you can do.' },
      {
        say: 'In an interview, tell it as a short story of the work: the goal, what you did, how you checked it, and what improved. Thirty seconds is plenty.',
        board: {
          title: 'Say it in thirty seconds',
          lines: [
            'The goal   I wanted to tell a true story in Arabic',
            'What I did   I wrote it and recorded it',
            'How I checked it   a fluent reader corrected it',
            'What improved   my second version had fewer slips',
          ],
        },
      },
      { say: 'Practice it aloud twice. Say what you did, not what you hoped. “My second version had fewer ending mistakes” is a strong, true sentence.' },
      { say: 'One line to say in Arabic: دَرَسْتُ الْعَرَبِيَّة, “I studied Arabic.” And كَتَبْتُ قِصَّة, “I wrote a story.” Small, true and yours.' },
      { phrase: { text: 'دَرَسْتُ الْعَرَبِيَّة', say: 'darastu l-ʿarabiyya · da-RAS-tu l-ʿa-ra-BIY-ya', means: 'I studied Arabic' } },
      {
        say: 'What next? ARAB 202 gives you the future, opinions and plans. Meanwhile keep a weekly journal and keep a regular reader.',
        board: {
          title: 'What to learn next',
          lines: [
            'ARAB 202   the future, wants, opinions',
            'Weekly: one short journal entry',
            'A regular reader or language partner',
            'Read a little real Arabic every week',
          ],
        },
      },
      { say: 'A little each week beats a lot once. You started this class not knowing what a root was. Now you can see one, tell a story and show your work.' },
      { speak: { text: 'دَرَسْتُ الْعَرَبِيَّة', say: 'darastu l-ʿarabiyya · da-RAS-tu l-ʿa-ra-BIY-ya', means: 'I studied Arabic' } },
      { speak: { text: 'كَتَبْتُ قِصَّة', say: 'katabtu qiṣṣa · KA-tab-tu QIS-sa', means: 'I wrote a story' } },
      { speak: { text: 'أَرْسَلْتُ الْقِصَّة', say: 'arsaltu l-qiṣṣa · ar-SAL-tu l-QIS-sa', means: 'I sent the story' } },
      {
        check: {
          ask: 'Which résumé line is honest?',
          replies: ['Arabic: fluent', 'Arabic: beginner-intermediate (studying); wrote and recorded a short story', 'Arabic: certified interpreter'],
          right: 1,
          why: 'It states your real level and what you did. “Fluent” and “certified” would claim what you have not earned.',
        },
      },
      {
        check: {
          ask: 'Which belongs in your project folder?',
          replies: ['Only the final text', 'The final text, the recording, the correction log and earlier versions', 'Only the recording'],
          right: 1,
          why: 'The whole trail shows your growth and lets you redo anything. The earlier versions prove your improvement.',
        },
      },
      {
        check: {
          ask: 'What belongs in a thirty-second interview answer about the project?',
          replies: ['The goal, what you did, how you checked it, and what improved', 'Every sentence of the story', 'Only the grade'],
          right: 0,
          why: 'A short story of the work: goal, action, check, result. It shows how you work, which is what the interviewer wants to know.',
        },
      },
      {
        lab: {
          title: 'The portfolio table',
          at: 0,
          intro: 'Come to the demonstration table. A finished pack lies here, with a résumé draft beside it. Check that every claim is true.',
          steps: [
            { do: 'Open the pack', see: 'It holds a one-page story with English under each line, an eight-word root chart, a recording link and a “checked by” note with a date.' },
            {
              do: 'Read the résumé draft',
              ask: 'The draft says “Fluent in Arabic.” What do you do?',
              replies: ['Keep it; it sounds strong', 'Change it to “beginner-intermediate (studying)” and say what you did', 'Delete the line'],
              right: 1,
              why: 'Claim only what is true. A precise, honest line serves you better than a big claim an interviewer can test in one sentence.',
            },
            {
              do: 'Practice the thirty-second answer',
              ask: 'Which sentence is the best “result”?',
              replies: ['I am great at Arabic now', 'My second version had fewer ending mistakes than my first', 'It was easy'],
              right: 1,
              why: 'It is specific, true and shows improvement you can point to in your folder.',
            },
            { do: 'Share a view-only link', see: 'You set the link to view only and check that no private details show. Umm Khalil nods: “Now it can travel without you.”' },
          ],
          record: 'Write your résumé line and your thirty-second answer, and read them aloud once.',
          after: 'A project you can explain, show and prove: that is what an interviewer remembers.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I studied Arabic.”', accept: [...arabic('درست العربية'), ...roman('darastu l-ʿarabiyya', 'darastu al-ʿarabiyya', 'darastu l-ʿarabiyyah', 'darastu al-ʿarabiyyah')], hint: 'daras- + the ending for I + Arabic (the language)' } },
      { translate: { ask: 'Write in Arabic or romanization: “I wrote a story.”', accept: [...arabic('كتبت قصة'), ...roman('katabtu qiṣṣa{|h}')], hint: 'katab- + the ending for I + story' } },
      {
        listen: {
          text: 'أَوَّلًا كَتَبْتُ قِصَّة، ثُمَّ سَجَّلْتُ قِصَّتِي',
          ask: 'What did the speaker do first?',
          replies: ['Recorded it', 'Wrote a story', 'Sent it'],
          right: 1,
          why: 'أَوَّلًا means “first”: كَتَبْتُ قِصَّة, “I wrote a story.” Then (ثُمَّ) came the recording.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for Arabic and your thirty-second answer about the project. Keep every word true.',
          example: 'Arabic, beginner-intermediate (studying). I wrote and recorded a short story, had it corrected, and revised it.',
        },
      },
      { pause: PAUSE },
      { say: 'You planned it, made it, checked it and finished it. That is the real skill, in any subject. أَحْسَنْتَ, well done. شُكْرًا!' },
    ],
    recap: [
      'A finished pack: one page (Arabic with English), eight roots, a recording, and a checked-by note with a date.',
      'Keep everything in a folder with earlier versions, and share a view-only link with no private details.',
      'On a résumé, state your real level and what you did. Never claim “fluent” without a test to show.',
      'Tell the project in thirty seconds: goal, what you did, how you checked it, what improved.',
    ],
    words: [
      { term: 'عَرَبِيَّة (ʿarabiyya)', means: 'Arabic (the language)', say: 'ʿa-ra-BIY-ya' },
      { term: 'دَرَسْتُ (darastu)', means: 'I studied', say: 'da-RAS-tu' },
      { term: 'تَعَلَّمَ (taʿallama)', means: 'he learned', say: 'ta-ʿAL-la-ma' },
      { term: 'سَجَّلْتُ (sajjaltu)', means: 'I recorded', say: 'saj-JAL-tu' },
      { term: 'أَرْسَلْتُ (arsaltu)', means: 'I sent', say: 'ar-SAL-tu' },
      { term: 'نِهَايَة (nihāya)', means: 'end', say: 'ni-HAA-ya' },
      { term: 'أَحْسَنْتَ (aḥsanta)', means: 'well done (to a man)', say: 'aḥ-SAN-ta' },
      { term: 'قِصَّة (qiṣṣa)', means: 'story', say: 'QIS-sa' },
    ],
    homework: {
      deed: 'Finish your Story Pack: page, recording, résumé line, 30-second answer',
      how: '1. Make the final page: title and date, each Arabic sentence with its English under it, the eight-word root chart, the recording link, and a “checked by” note. 2. Put the final text, recording, correction log and earlier versions in one folder, with a backup. 3. Write one honest résumé line for your Arabic. 4. Write and say aloud a thirty-second answer: goal, what you did, how you checked it, what improved. 5. Share the page view-only with one person and ask what they noticed.',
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
  {
    ask: 'You see مِفْتَاح and know فَتَحَ means “he opened.” With the مِـ tool pattern, what is a مِفْتَاح most likely to be?',
    replies: ['A place for opening', 'A tool for opening, a key', 'One who opens', 'The thing that was opened'],
    right: 1,
    why: 'The مِـ pattern names a tool, so a tool for opening: a key. The place pattern starts with مَـ, and “opened” sounds like مَفْتُوح.',
  },
  {
    ask: 'The root ع م ل means working. Which word is the DOER of that root?',
    replies: ['مَعْمَل', 'عَمَل', 'عَامِل', 'مَعْمُول'],
    right: 2,
    why: 'The doer pattern sounds like كَاتِب, with a long ā after the first letter: عَامِل, a worker. مَعْمَل is the place, a lab.',
  },
  {
    ask: 'Which sentence means “Sara asked the teacher”?',
    replies: ['سَأَلَتْ سَارَة الْمُعَلِّم', 'سَأَلَ سَارَة الْمُعَلِّم', 'سَأَلْتُ سَارَة الْمُعَلِّم', 'سَأَلْنَا سَارَة الْمُعَلِّم'],
    right: 0,
    why: 'Sara is a woman, so the verb comes first and takes the she ending ـَتْ. سَأَلَ is he, سَأَلْتُ is I, and سَأَلْنَا is we.',
  },
  {
    ask: 'Which sentence has a slip?',
    replies: ['كَانَتْ لَيْلَى مَشْغُولَةً', 'لَمْ أَكُنْ فِي الْمَكْتَب', 'لَمْ ذَهَبْتُ إِلَى الْبَيْت', 'كُنْتُ مَرِيضًا أَمْس'],
    right: 2,
    why: 'لَمْ must be followed by the present verb, لَمْ أَذْهَبْ. Here it stands before a past verb. The other three are correct.',
  },
  {
    ask: 'Which sentence best OPENS a short story told with order words?',
    replies: ['أَخِيرًا رَجَعْنَا إِلَى الْبَيْت', 'ثُمَّ شَرِبْنَا الْقَهْوَة', 'لِأَنَّ الْمَطْعَم كَانَ مُغْلَقًا', 'أَوَّلًا وَصَلْنَا إِلَى الْمَطَار'],
    right: 3,
    why: 'أَوَّلًا means “first,” so it opens the story. أَخِيرًا closes it, ثُمَّ is a later step, and لِأَنَّ gives a reason.',
  },
  {
    ask: 'A hotel guest says he lost his key yesterday. What goes in the log under “What happened”?',
    replies: ['He was careless with his key', 'He says he lost his key yesterday', 'The hotel is at fault', 'Someone stole the key'],
    right: 1,
    why: 'A log records what was said. “Careless,” “at fault” and “stole” are guesses nobody has checked.',
  },
  {
    ask: 'A news item says قَالَ الْمُدِير إِنَّ الْمَكْتَب مُغْلَق. What do you write in your news log?',
    replies: ['The office is closed.', 'The manager closed the office.', 'The office said it is closed.', 'The manager said the office is closed.'],
    right: 3,
    why: 'قَالَ إِنَّ means “said that.” Your log reports the claim and who made it, not a fact you have not checked.',
  },
  {
    ask: 'A customer’s message does not say what he wants done about his empty box. What goes in that ticket field?',
    replies: ['“Not stated: ask the customer”', 'A refund, because it is usual', 'A replacement, to be safe', 'Nothing, silently blank'],
    right: 0,
    why: '“Not stated: ask” is true and tells the next person what to do. A guess may start the wrong fix, and a silent blank hides the gap.',
  },
  {
    ask: 'A fluent reader corrects three of your verb endings in your story. What is the best next step?',
    replies: ['Argue that your version was fine', 'Note each correction and why, fix the story, and re-record', 'Throw the story away', 'Ignore the corrections you do not understand'],
    right: 1,
    why: 'Log before, after and why, then rewrite and re-record. If you do not understand one, ask “why?” once rather than ignoring it.',
  },
  {
    ask: 'After this class, how should you describe your Arabic on a résumé?',
    replies: ['Fluent in Arabic', 'Native-level Arabic reader', 'Arabic: certified interpreter', 'Arabic: beginner-intermediate, studying; can tell a simple story about past events'],
    right: 3,
    why: 'Say your real level and what you can do. Fluent or certified would claim what you have not earned, and an interviewer can test it.',
  },
];
